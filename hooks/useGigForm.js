"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { useFormik } from "formik";
import Cookies from "js-cookie";
import axios from "axios";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { API } from "@/lib/api";
import { API_BASE_URL } from "@/lib/constants";
import useApiHandler from "./useApiHandler";

const EMPTY_VALUES = {
  title: "",
  category: "",
  subCategory: "",
  overview: "",
  description: "",
  requirements: "",
  services: [],
  attributes: [],
  pricingModel: "",
  fixedPrice: null,
  hourlyPrice: null,
  minPrice: null,
  totalPlans: "1",
  pricingTable: null,
  revisions: null,
  deliveryDays: null,
  faqs: [],
  banners: null,
  attachments: null,
};

export default function useGigForm(gigId) {
  const { uploadAndAttachMedia } = useApiHandler();
  const router = useRouter();
  const isEdit = Boolean(gigId);

  // ===============================
  // States
  // ===============================
  const [gigData, setGigData] = useState(null);
  const [categoriesData, setCategoriesData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(1);

  // ===============================
  // Fetch gig data if edit mode
  // ===============================
  useEffect(() => {
    if (!isEdit) return;

    const fetchGig = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/gigs/${gigId}`, {
          headers: { Authorization: `Bearer ${Cookies.get("token")}` },
        });
        setGigData(res.data.data.attributes);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load gig");
      }
    };

    fetchGig();
  }, [gigId, isEdit]);

  // ===============================
  // Fetch categories
  // ===============================
  useEffect(() => {
    API.getAllCategories()
      .then((res) => setCategoriesData(res))
      .catch(() => toast.warn("Couldn't fetch categories"));
  }, []);

  // ===============================
  // Formik initialValues
  // ===============================
  const initialValues = useMemo(() => {
    if (!gigData) return EMPTY_VALUES;
    return {
      ...EMPTY_VALUES,
      title: gigData.title ?? "",
      overview: gigData.overview ?? "",
      description: gigData.description ?? "",
      requirements: gigData.requirements ?? "",
      pricingModel: gigData.pricingModel ?? "",
      fixedPrice: gigData.fixedPrice ?? null,
      hourlyPrice: gigData.hourlyPrice ?? null,
      minPrice: gigData.minPrice ?? null,
      revisions: gigData.revisions ?? null,
      deliveryDays: gigData.deliveryDays ?? null,
      faqs: gigData.faqs ?? [],
      attributes: gigData.attributes ?? [],
      category: gigData.category?.data?.id ?? "",
      subCategory: gigData.subCategory?.data?.id ?? "",
      services: gigData.services?.data?.map((s) => s.id) ?? [],
    };
  }, [gigData]);

  const formik = useFormik({
    initialValues,
    enableReinitialize: true,
    onSubmit: async (values) => {
      console.log(values, "gig form values");
      const formData = {
        fixedPrice: values.fixedPrice,
      };

      if (isEdit && !gigId) return toast.error("Invalid Gig ID");
      if (!values.banners && !isEdit)
        return toast.error("Upload at least 1 banner");

      try {
        setLoading(true);

        const fixedPriceFromTable = values.pricingTable?.price?.[0]
          ? Number(values.pricingTable.price[0])
          : null;

        // Prepare payload
        const payload = Object.fromEntries(
          Object.entries({
            ...values,
            fixedPrice: fixedPriceFromTable, // 👈 override here
          })
            .filter(([key]) => !["banners", "attachments"].includes(key))
            .map(([key, value]) => {
              if (["category", "subCategory", "services"].includes(key)) {
                return [key, { connect: key === "services" ? value : [value] }];
              }
              return [key, key.includes("Price") ? Number(value) : value];
            })
        );

        const formData = new FormData();
        formData.append("data", JSON.stringify(payload));

        const url = `${API_BASE_URL}/gigs${isEdit ? `/${gigId}` : ""}`;
        const method = isEdit ? "put" : "post";

        const res = await axios({
          method,
          url,
          data: formData,
          headers: { Authorization: `Bearer ${Cookies.get("token")}` },
        });
        const finalGigId = isEdit ? gigId : res.data.data.id;

        await uploadAllMedia(finalGigId);
        toast.success(isEdit ? "Gig updated" : "Gig created");
      } catch (err) {
        console.error(err);
        toast.error("Something went wrong");
      } finally {
        setLoading(false);
      }
    },
  });

  // ===============================
  // Derived dropdowns
  // ===============================
  const categories = useMemo(
    () => categoriesData.map((c) => ({ label: c.title, value: c.id })),
    [categoriesData]
  );

  const subCategories = useMemo(() => {
    const cat = categoriesData.find(
      (c) => c.id === Number(formik.values.category)
    );
    return (
      cat?.subCategories?.map((s) => ({ label: s.title, value: s.id })) || []
    );
  }, [categoriesData, formik.values.category]);

  const services = useMemo(() => {
    const cat = categoriesData.find(
      (c) => c.id === Number(formik.values.category)
    );
    const sub = cat?.subCategories?.find(
      (s) => s.id === Number(formik.values.subCategory)
    );
    return sub?.services?.map((s) => ({ label: s.title, value: s.id })) || [];
  }, [categoriesData, formik.values.category, formik.values.subCategory]);

  // ===============================
  // Accordion
  // ===============================
  const activeAccordions = useMemo(
    () => Array.from({ length: activeStep }, (_, i) => i),
    [activeStep]
  );

  // ===============================
  // Handlers
  // ===============================
  const handleAttributeClick = useCallback(
    (attr) => {
      const updated = formik.values.attributes.includes(attr)
        ? formik.values.attributes.filter((a) => a !== attr)
        : [...formik.values.attributes, attr];
      formik.setFieldValue("attributes", updated);
    },
    [formik.values.attributes]
  );

  const handlePartialUpdate = useCallback(
    (nextStep) => {
      if (activeStep < nextStep) setActiveStep(nextStep);
    },
    [activeStep]
  );

  const uploadAllMedia = useCallback(
    async (gigId) => {
      try {
        const uploads = [];

        if (formik.values.banners) {
          uploads.push(
            uploadAndAttachMedia({
              files: formik.values.banners,
              entryId: gigId,
              modelName: "api::gig.gig",
              field: "banners",
              path: "/gigs/banners",
            })
          );
        }

        if (formik.values.attachments?.length) {
          uploads.push(
            uploadAndAttachMedia({
              files: formik.values.attachments,
              entryId: gigId,
              modelName: "api::gig.gig",
              field: "attachments",
              path: "/gigs/attachments",
            })
          );
        }

        await Promise.all(uploads);
        router.push(`/seller-dashboard/gig/preview/${gigId}`);
      } catch (err) {
        console.error(err);
        toast.error("Error uploading media");
      }
    },
    [
      formik.values.banners,
      formik.values.attachments,
      router,
      uploadAndAttachMedia,
    ]
  );

  return {
    formik,
    loading,
    isEdit,
    activeStep,
    activeAccordions,
    categories,
    subCategories,
    services,
    attributes: formik.values.attributes,
    setActiveStep,
    handleAttributeClick,
    handlePartialUpdate,
    gigData,
  };
}
