"use client";

import {
  Box,
  Button,
  Checkbox,
  Container,
  HStack,
  Spacer,
  Stack,
  Switch,
  Text,
  Input,
  Tabs,
  TabList,
  Tab,
} from "@chakra-ui/react";
import React from "react";
import MyGigCard from "@/components/MyGigCard";
import Loading from "../loading";
import useGigs from "@/hooks/useGigs";

const Page = () => {
  const {
    loading,
    gigs,
    search,
    setSearch,
    tabs,
    selectedTab,
    setSelectedTab,
    acceptingOrders,
    handleUpdate,
    refreshGigs,
  } = useGigs();

  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <Box w="full" p={[4, 8]} bgColor="#f6f6f6">
          <Container maxW={["full", "3xl", "5xl", "6xl"]}>
            {/* Header */}
            <HStack w="full" justifyContent="space-between" py={4}>
              <Text fontSize={["2xl", "3xl"]} fontWeight="medium">
                My Gigs
              </Text>
              <Button
                colorScheme="yellow"
                bgColor="brand.primary"
                fontSize="sm"
                color="#FFF"
                as="a"
                href="/seller-dashboard/work/create"
              >
                Create Gig
              </Button>
            </HStack>

            {/* Search & Toggles */}
            <Stack
              direction={["column", "row"]}
              alignItems="center"
              justifyContent="center"
              mb={4}
              w="full"
            >
              <Input
                w={["full", "xs"]}
                bgColor="#FFF"
                rounded="full"
                placeholder="Search gig"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <Spacer />
              <Stack
                w="full"
                direction="row"
                alignItems="center"
                gap={4}
                pt={[2, 0]}
              >
                <HStack
                  w="full"
                  pr={[0, 4]}
                  borderRightWidth="0.5px"
                  justifyContent={["flex-start", "flex-end"]}
                  flex={6}
                >
                  <Text fontSize={["xs", "sm"]} fontWeight="medium">
                    Accepting Orders
                  </Text>
                  <Switch
                    size={["sm", "md"]}
                    colorScheme="yellow"
                    isChecked={acceptingOrders}
                    onChange={(e) =>
                      handleUpdate({ acceptingOrders: e.target.checked })
                    }
                  />
                </HStack>
                <HStack
                  pl={[0, 4]}
                  borderLeftWidth="0.5px"
                  justifyContent={["flex-end", "flex-start"]}
                >
                  <Checkbox bgColor="#FFF" />
                  <Text fontWeight="medium" fontSize={["xs", "sm"]}>
                    Weekends Off
                  </Text>
                </HStack>
              </Stack>
            </Stack>

            {/* Tabs */}
            <Tabs
              colorScheme="yellow"
              index={tabs.findIndex((t) => t.value === selectedTab)}
              onChange={(index) => setSelectedTab(tabs[index]?.value)}
            >
              <TabList>
                {tabs?.map((status, key) => (
                  <Tab
                    key={key}
                    fontWeight="medium"
                    fontSize={["sm", "md"]}
                    _selected={{
                      color: "brand.primary",
                      borderBottomColor: "brand.primary",
                    }}
                  >
                    {status?.name}
                  </Tab>
                ))}
              </TabList>
            </Tabs>

            <Box mt={4}>
              {gigs?.length > 0 ? (
                gigs.map((gig, i) => (
                  <MyGigCard
                    key={i}
                    id={gig?.id}
                    title={gig?.title}
                    banner={gig?.banner}
                    views={gig?.viewsCount || "0"}
                    currency={gig?.currency}
                    price={gig?.fixedPrice}
                    orders={gig?.orders || "0"}
                    earnings={gig?.earnings || "0"}
                    isActive={gig?.isActive}
                    adminRemarks={
                      gig?.status === "processing" ? gig?.adminRemarks : null
                    }
                    onUpdate={refreshGigs} // or expose a refresh function in the hook
                  />
                ))
              ) : (
                <Text fontSize="xl" textAlign="center">
                  No gigs found.
                </Text>
              )}
            </Box>
          </Container>
        </Box>
      )}
    </>
  );
};

export default Page;
