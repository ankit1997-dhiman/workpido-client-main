"use client";
import React, { useState, useEffect, useMemo } from "react";
import GigCard from "@/components/GigCard";
import { API } from "@/lib/api";
import {
  Box,
  Button,
  Container,
  Flex,
  HStack,
  Stack,
  Text,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  IconButton,
} from "@chakra-ui/react";
import { toast } from "react-toastify";
import GigFilters from "@/components/GigFilters";
import { useRouter, useSearchParams } from "next/navigation";
import { IoGridSharp } from "react-icons/io5";
import { FaList } from "react-icons/fa";
import { BsChevronDown } from "react-icons/bs";
import { NoResults } from "@/components/NoResults";
import GigCardSkeleton from "@/components/GigCardSkeleton";

const Gigs = ({ params }) => {
  const { slug } = params;
  const queryParams = useSearchParams();

  // State Management
  const [gigs, setGigs] = useState([]);
  const [visibleCount, setVisibleCount] = useState(10);
  const [loading, setLoading] = useState(true);
  const [layout, setLayout] = useState("grid");
  const [sort, setSort] = useState("latest");
  const [services, setServices] = useState([]);
  const [category, setCategory] = useState({ title: "", id: "" });

  // Memoized Filters
  const existingFilters = useMemo(() => {
    const filters = {};
    for (const [key, value] of queryParams.entries()) {
      filters[key] = value;
    }
    filters.subcategory = slug; // Dynamically add subcategory
    return new URLSearchParams(filters).toString();
  }, [queryParams, slug]);

  // Fetch Gigs Based on Filters
  const fetchGigs = async (query) => {
    setLoading(true);
    setGigs([]); // ✅ reset old data so UI shows skeletons

    try {
      const res = await API.getGigs(slug, query);
      setGigs(Array.isArray(res) ? res : []);
    } catch (error) {
      toast.error("Couldn't fetch Gigs");
      setGigs([]); // ✅ ensure empty state only after failure
    } finally {
      setLoading(false);
    }
  };

  // Fetch Services Based on Slug
  const fetchServices = async () => {
    try {
      const res = await API.getSubcategoryServices(
        slug?.replace(/-/g, " ")?.toLowerCase()
      );
      console.log(res, "response");
      setServices(res || []);
    } catch (error) {
      console.error("Error fetching services:", error);
    }
  };

  // Find Category Helper
  const findCategory = (data, target) => {
    if (!data) return null;

    for (const category of data) {
      if (category.title === target) {
        return { title: category.title, id: category.id };
      }
      if (category.subCategories) {
        const result = findCategory(category.subCategories, target);
        if (result) return result;
      }
    }
    return null;
  };

  // Initial Data Fetch
  useEffect(() => {
    fetchGigs(existingFilters);
    fetchServices();

    // Load Categories from Session Storage
    const categories = JSON.parse(sessionStorage.getItem("categories")) || [];
    const matchedCategory = findCategory(categories, slug?.replace(/-/g, " "));
    setCategory(matchedCategory || { title: "", id: "" });
  }, [existingFilters, slug]);

  console.log(gigs, "these are gigs");

  return (
    <Container maxW={["full", "3xl", "5xl", "7xl"]}>
      <Box p={[4, 8, 16]} my={8}>
        {/* Breadcrumbs */}
        <HStack mb={2}>
          <Text
            fontSize={"sm"}
            color={"gray.600"}
            as={"a"}
            href={`/category/${category?.id}`}
          >
            {category?.title}
          </Text>
          <Text fontSize={"sm"} color={"gray.600"}>
            {">"}
          </Text>
          <Text fontSize={"sm"} color={"gray.600"}>
            {slug?.replace(/-/g, " ")}
          </Text>
        </HStack>

        {/* Page Title */}
        <Text
          fontSize={["2xl", 26]}
          fontWeight={600}
          textTransform={"capitalize"}
        >
          {slug?.replace(/-/g, " ")}
        </Text>

        {/* Service Buttons */}
        <Flex
          w={"full"}
          mt={3}
          mb={6}
          gap={4}
          direction={"row"}
          overflowX={"scroll"}
          className="hide-scrollbar"
        >
          {services?.map((item) => (
            <Button
              key={item.id}
              bgColor={"#FFF"}
              border={"1px"}
              borderColor={"#e2e2e2"}
              fontWeight={"normal"}
              fontSize={["xs", "sm"]}
              py={1}
              textTransform={"capitalize"}
              size={["sm", "md"]}
              onClick={() => fetchGigs(`service=${item?.id}`)}
            >
              {item?.title}
            </Button>
          ))}
        </Flex>

        {/* Filters & Sorting */}
        <HStack w={"full"} justifyContent={"space-between"} mb={4}>
          <Text fontSize={"sm"} color={"gray.600"}>
            {gigs?.length} {gigs?.length === 1 ? "service" : "services"}{" "}
            available
          </Text>
          <HStack gap={4}>
            {/* Layout Toggle */}
            <HStack gap={2}>
              <IconButton
                icon={<IoGridSharp fontSize={"12px"} />}
                size={"xs"}
                variant={"ghost"}
                onClick={() => setLayout("grid")}
                color={layout === "grid" ? "twitter.500" : "black"}
              />
              <IconButton
                icon={<FaList fontSize={"12px"} />}
                size={"xs"}
                variant={"ghost"}
                onClick={() => setLayout("stack")}
                color={layout === "stack" ? "twitter.500" : "black"}
              />
            </HStack>

            {/* Sort Dropdown */}
            <HStack gap={0}>
              <Text fontSize={"xs"} fontWeight={"semibold"} color={"gray.800"}>
                Sort by
              </Text>
              <Menu>
                <MenuButton
                  as={Button}
                  variant={"ghost"}
                  size={"xs"}
                  fontSize={"xs"}
                  color={"twitter.500"}
                  rightIcon={<BsChevronDown />}
                >
                  {sort}
                </MenuButton>
                <MenuList>
                  <MenuItem
                    fontSize={"xs"}
                    onClick={() => setSort("recommended")}
                  >
                    Recommended
                  </MenuItem>
                  <MenuItem fontSize={"xs"} onClick={() => setSort("latest")}>
                    Latest Gigs
                  </MenuItem>
                </MenuList>
              </Menu>
            </HStack>
          </HStack>
        </HStack>

        {/* Content Layout  starts */}

        <div className="flex flex-col lg:flex-row justify-between gap-6">
          <div className="w-full lg:w-[30%]">
            <GigFilters category={slug} />
          </div>
          <div className="w-full lg:w-[70]">
            <div
              className={`grid ${
                !loading && gigs?.length === 0
                  ? "grid-cols-1"
                  : "grid-cols-1 md:grid-cols-3"
              } gap-8`}
            >
              {loading ? (
                Array.from({ length: 4 }).map((_, i) => (
                  <GigCardSkeleton key={i} />
                ))
              ) : gigs?.length > 0 ? (
                <>
                  {gigs.slice(0, visibleCount).map((gig) => (
                    <GigCard key={gig.id} gig={gig} layout={layout} />
                  ))}

                  {visibleCount < gigs.length && (
                    <div className="col-span-full flex justify-center mt-6">
                      <button
                        onClick={() => setVisibleCount((prev) => prev + 5)}
                        className="px-6 py-2 rounded-md bg-black text-white hover:opacity-80"
                      >
                        Load More
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <NoResults />
              )}
            </div>
          </div>
        </div>

        {/* Content Layout */}
      </Box>
    </Container>
  );
};

export default Gigs;
