import { useEffect, useState, useMemo, useCallback } from "react";
import { toast } from "react-toastify";
import useAuth from "./useAuth";
import { API } from "@/lib/api";

export default function useGigs() {
  const { me } = useAuth();

  // loading states
  const [fetchLoading, setFetchLoading] = useState(true);
  const [updateLoading, setUpdateLoading] = useState(false);

  const [selectedTab, setSelectedTab] = useState("all");
  const [unfilteredGigs, setUnfilteredGigs] = useState([]);
  const [acceptingOrders, setAcceptingOrders] = useState(false);
  const [search, setSearch] = useState("");

  const tabs = [
    { name: "All", value: "all" },
    { name: "Active", value: "active" },
    { name: "Review", value: "processing" },
    { name: "Rejected", value: "rejected" },
  ];

  /* ---------------- Fetch gigs ---------------- */
  const fetchGigs = useCallback(async () => {
    setFetchLoading(true);
    try {
      const res = await API.myGigs(selectedTab);
      setUnfilteredGigs(res);
    } catch (error) {
      console.error(error);
      toast.error("Error while fetching gigs");
    } finally {
      setFetchLoading(false);
    }
  }, [selectedTab]);

  useEffect(() => {
    fetchGigs();
  }, [fetchGigs]);

  /* ---------------- Update user (accepting orders) ---------------- */
  const handleUpdate = async (data) => {
    if (!data) return;

    setUpdateLoading(true);
    try {
      await API.updateMe(data);
      await me();
      setAcceptingOrders((prev) => !prev);
      toast.success("Updated successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Could not update status");
    } finally {
      setUpdateLoading(false);
    }
  };

  /* ---------------- Search filter ---------------- */
  const gigs = useMemo(() => {
    if (!search) return unfilteredGigs;
    return unfilteredGigs.filter((gig) =>
      gig?.title?.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, unfilteredGigs]);

  return {
    // combined loading (optional)
    loading: fetchLoading || updateLoading,

    // individual loadings (recommended)
    fetchLoading,
    updateLoading,
    gigs,
    tabs,
    selectedTab,
    setSelectedTab,
    search,
    setSearch,
    acceptingOrders,
    handleUpdate,
    refreshGigs: fetchGigs, // useful after card updates
  };
}
