import { useEffect, useMemo, useState } from "react";
import { API } from "@/lib/api";

export default function useGigCategories(categoryId, subCategoryId) {
  const [data, setData] = useState([]);

  useEffect(() => {
    API.getAllCategories().then(setData);
  }, []);

  const categories = useMemo(() => {
    return data.map((c) => ({
      label: c.title,
      value: c.id,
    }));
  }, [data]);

  const subCategories = useMemo(() => {
    return (
      data
        .find((c) => c.id == categoryId)
        ?.subCategories?.map((s) => ({
          label: s.title,
          value: s.id,
        })) || []
    );
  }, [data, categoryId]);

  const services = useMemo(() => {
    return (
      data
        .find((c) => c.id == categoryId)
        ?.subCategories?.find((s) => s.id == subCategoryId)
        ?.services?.map((srv) => ({
          label: srv.title,
          value: `${srv.id}`,
        })) || []
    );
  }, [data, categoryId, subCategoryId]);

  const attributes = useMemo(() => {
    return (
      data
        .find((c) => c.id == categoryId)
        ?.subCategories?.find((s) => s.id == subCategoryId)
        ?.services?.map((srv) => ({
          label: srv.title,
          attributes: srv.serviceAttributes?.map((a) => ({
            label: a.title,
            value: a.id,
          })),
        })) || []
    );
  }, [data, categoryId, subCategoryId]);

  return { categories, subCategories, services, attributes };
}
