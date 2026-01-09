"use client";
import useApiHandler from "@/hooks/useApiHandler";
import {
  Accordion,
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  Box,
  Button,
  Text,
} from "@chakra-ui/react";
import React from "react";

const PlanAccordion = ({ data, onClick, loading, gig }) => {
  const { prepareOrder } = useApiHandler();
  console.log("PlanAccordion data:", gig);
  console.log("Plan data:", data);

  return (
    <Accordion
      allowToggle
      allowMultiple
      gap={8}
      bgColor={"#FFF"}
      boxShadow={"base"}
    >
      {data?.plans?.map((plan, i) => (
        <AccordionItem key={i}>
          <AccordionButton>
            <Box as="span" flex="1" textAlign="left">
              <Text
                fontSize={"md"}
                fontWeight={"medium"}
                color={"brand.primary"}
              >
                {plan} -{data?.seller?.currency?.isoCode} {data?.price[i]}
              </Text>
            </Box>
            <AccordionIcon />
          </AccordionButton>

          <AccordionPanel pb={4}>
            {Object.keys(data?.data || {})?.map((attribute, index) => (
              <Text key={index} py={2}>
                {attribute}: {data?.data[attribute][i] || "-"}
              </Text>
            ))}

            <Box py={4}>
              <Button
                w={"full"}
                bgColor={"brand.primary"}
                colorScheme="green"
                isLoading={loading}
                isDisabled={loading}
                onClick={
                  () =>
                    prepareOrder({
                      title: data?.title,
                      currency: data?.seller?.currency?.isoCode,
                      amount: data?.price[i],
                      gigId: gig?.id,
                      type: plan,
                    })

                  // onClick({
                  //   title: data?.title,
                  //   currency: data?.seller?.currency?.isoCode,
                  //   amount: data?.price[i],
                  //   gigId: gig?.id,
                  //   type: plan,
                  // })
                }
              >
                Buy Now {data?.price[i]}
              </Button>
            </Box>
          </AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

export default PlanAccordion;
