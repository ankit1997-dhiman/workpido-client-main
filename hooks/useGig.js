// hooks/useGig.js
import { useState, useCallback, useMemo, useRef } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { toast } from "react-toastify";
import { API_BASE_URL } from "@/lib/constants";

export const useGig = (uploadAndAttachMedia) => {
  const mountedRef = useRef(true);

  /* ---------------- Loading States ---------------- */
  const [loading, setLoading] = useState({
    create: false,
    update: false,
    delete: false,
    fetch: false,
    upload: false,
  });

  const [error, setError] = useState(null);

  /* ---------------- Cleanup ---------------- */
  const cleanup = () => {
    mountedRef.current = false;
  };

  /* ---------------- Helpers ---------------- */
  const setLoadingState = (key, value) => {
    mountedRef.current && setLoading((prev) => ({ ...prev, [key]: value }));
  };

  const getAuthHeaders = useMemo(
    () => ({
      Authorization: `Bearer ${Cookies.get("token")}`,
    }),
    []
  );

  /* ---------------- Validation ---------------- */
  const validateGigData = useCallback((data, isUpdate = false) => {
    if (!isUpdate && !data?.banners?.length) {
      toast.error("You must upload at least 1 banner");
      return false;
    }

    if (!data?.category || !data?.subCategory) {
      toast.error("Please select a valid Category and Sub-Category");
      return false;
    }

    if (!isUpdate && (!data?.description || data.description.length < 100)) {
      toast.error("Description must be more than 100 characters");
      return false;
    }

    return true;
  }, []);

  /* ---------------- Prepare Payload ---------------- */
  const prepareGigData = useCallback((values) => {
    const data = {};

    Object.entries(values || {}).forEach(([key, value]) => {
      if (["banners", "attachments"].includes(key)) return;

      if (["category", "subCategory", "services"].includes(key)) {
        data[key] = {
          connect: key === "services" ? value : [value],
        };
      } else {
        data[key] = key.includes("Price") ? Number(value) : value;
      }
    });

    return data;
  }, []);

  /* ---------------- Upload Media ---------------- */
  const uploadMedia = useCallback(
    async (gigId, files, field) => {
      if (!files?.length) return true;

      setLoadingState("upload", true);
      try {
        await uploadAndAttachMedia({
          files,
          entryId: gigId,
          modelName: "api::gig.gig",
          field,
          path: `/gigs/${field}`,
        });
        return true;
      } catch (err) {
        console.error(err);
        toast.error(`Failed to upload ${field}`);
        return false;
      } finally {
        setLoadingState("upload", false);
      }
    },
    [uploadAndAttachMedia]
  );

  /* ---------------- Create Gig ---------------- */
  const createGig = useCallback(
    async (formData) => {
      if (!validateGigData(formData)) return null;

      setLoadingState("create", true);
      setError(null);

      try {
        toast.info("Creating your gig...");

        const data = prepareGigData(formData);
        const form = new FormData();
        form.append("data", JSON.stringify(data));

        const res = await axios.post(`${API_BASE_URL}/gigs`, form, {
          headers: getAuthHeaders,
        });

        const gigId = res?.data?.data?.id;
        Cookies.set("recentGigId", gigId);

        await uploadMedia(gigId, formData.banners, "banners");
        await uploadMedia(gigId, formData.attachments, "attachments");

        toast.success("Gig created successfully!");
        return gigId;
      } catch (err) {
        const msg = err?.response?.data?.message || "Failed to create gig";
        setError(msg);
        toast.error(msg);
        return null;
      } finally {
        setLoadingState("create", false);
      }
    },
    [validateGigData, prepareGigData, uploadMedia, getAuthHeaders]
  );

  /* ---------------- Update Gig ---------------- */
  const updateGig = useCallback(
    async (gigId, formData) => {
      if (!validateGigData(formData, true)) return false;

      setLoadingState("update", true);
      setError(null);

      try {
        toast.info("Updating your gig...");

        const data = prepareGigData(formData);
        const form = new FormData();
        form.append("data", JSON.stringify(data));

        await axios.put(`${API_BASE_URL}/gigs/${gigId}`, form, {
          headers: getAuthHeaders,
        });

        await uploadMedia(gigId, formData.banners, "banners");
        await uploadMedia(gigId, formData.attachments, "attachments");

        toast.success("Gig updated successfully!");
        return true;
      } catch (err) {
        const msg = err?.response?.data?.message || "Failed to update gig";
        setError(msg);
        toast.error(msg);
        return false;
      } finally {
        setLoadingState("update", false);
      }
    },
    [validateGigData, prepareGigData, uploadMedia, getAuthHeaders]
  );

  /* ---------------- Delete Gig ---------------- */
  const deleteGig = useCallback(
    async (gigId) => {
      setLoadingState("delete", true);
      setError(null);

      try {
        await axios.delete(`${API_BASE_URL}/gigs/${gigId}`, {
          headers: getAuthHeaders,
        });

        toast.success("Gig deleted successfully!");
        return true;
      } catch (err) {
        const msg = err?.response?.data?.message || "Failed to delete gig";
        setError(msg);
        toast.error(msg);
        return false;
      } finally {
        setLoadingState("delete", false);
      }
    },
    [getAuthHeaders]
  );

  /* ---------------- Fetch Gig ---------------- */
  const getGig = useCallback(
    async (gigId) => {
      setLoadingState("fetch", true);
      setError(null);

      try {
        const res = await axios.get(`${API_BASE_URL}/gigs/${gigId}`, {
          headers: getAuthHeaders,
        });

        return res?.data?.data ?? null;
      } catch (err) {
        const msg = err?.response?.data?.message || "Failed to fetch gig";
        setError(msg);
        toast.error(msg);
        return null;
      } finally {
        setLoadingState("fetch", false);
      }
    },
    [getAuthHeaders]
  );

  /* ---------------- Derived ---------------- */
  const isLoadingAny = Object.values(loading).some(Boolean);

  return {
    /* loading */
    loading,
    isLoadingAny,

    /* error */
    error,

    /* actions */
    createGig,
    updateGig,
    deleteGig,
    getGig,
    uploadMedia,

    /* cleanup */
    cleanup,
  };
};
