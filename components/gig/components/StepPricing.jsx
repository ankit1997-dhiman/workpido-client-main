"use client";

import CreateGigPopup from "@/components/CreateGigPopup";
import PricingTable from "@/components/PricingTable";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  HStack,
  Input,
  Select,
  Switch,
  Text,
  InputGroup,
  InputLeftAddon,
  InputRightAddon,
} from "@chakra-ui/react";

export default function StepPricing({
  formik,
  user,
  isEdit,
  activeAccordions,
  loading,
  handlePartialUpdate,
}) {
  const isPlans = formik.values.pricingModel === "plans";

  return (
    <Box>
      {/* Pricing Model */}
      <FormControl py={4} px={6}>
        <CreateGigPopup
          trigger={
            <HStack w="full" justifyContent="space-between">
              <HStack gap={8}>
                <FormLabel>Pricing Model</FormLabel>
                <Select
                  w="xs"
                  name="pricingModel"
                  value={formik.values.pricingModel ?? ""}
                  onChange={formik.handleChange}
                  placeholder="Please Select"
                >
                  <option value="fixed">Fixed Price</option>
                  <option value="plans">Plan Based</option>
                </Select>
              </HStack>

              {formik.values.pricingModel == "plans" ? (
                <HStack w={"full"} justifyContent={"flex-end"}>
                  <Text fontWeight={"semibold"}>1 Plan</Text>
                  <Switch
                    onChange={(e) =>
                      formik.setFieldValue(
                        "totalPlans",
                        e.target.checked ? 3 : 1
                      )
                    }
                  />
                  <Text fontWeight={"semibold"}>3 Plans</Text>
                </HStack>
              ) : null}
            </HStack>
          }
          body={
            <>
              <Text fontSize="sm" fontWeight="semibold">
                Choose Your Pricing Model
              </Text>
              <br />
              <Text fontSize="xs">
                <b>Fixed:</b> Charge a single fixed amount for this Gig.
              </Text>
              <Text fontSize="xs">
                <b>Plan Based:</b> Create multiple plans for different needs.
              </Text>
            </>
          }
        />
      </FormControl>

      {/* Fixed Price */}
      {!isPlans && (
        <FormControl py={4} px={6}>
          <HStack>
            <FormLabel flex={1}>Fixed Price</FormLabel>
            <InputGroup w="xs">
              <InputLeftAddon>{user?.currency?.symbol}</InputLeftAddon>
              <Input
                type="number"
                name="fixedPrice"
                value={formik.values.fixedPrice}
                onChange={formik.handleChange}
                placeholder="Fixed price"
              />
            </InputGroup>
          </HStack>

          {!user?.currency?.isoCode && (
            <Text color="red" pt={2} fontSize="xs" fontWeight="semibold">
              Please add your currency in profile
            </Text>
          )}
        </FormControl>
      )}

      {/* Revisions */}
      {!isPlans && (
        <FormControl py={4} px={6}>
          <HStack>
            <FormLabel flex={1}>Revisions</FormLabel>
            <Input
              w="xs"
              name="revisions"
              value={formik.values.revisions}
              onChange={formik.handleChange}
              placeholder="Allowed revisions"
            />
          </HStack>
        </FormControl>
      )}

      {/* Delivery Days */}
      {!isPlans && (
        <FormControl py={4}>
          <CreateGigPopup
            trigger={
              <HStack px={6}>
                <FormLabel flex={1}>Delivery Days</FormLabel>
                <InputGroup w="xs">
                  <Input
                    type="number"
                    name="deliveryDays"
                    value={formik.values.deliveryDays}
                    onChange={formik.handleChange}
                    placeholder="Delivery time"
                  />
                  <InputRightAddon>Days</InputRightAddon>
                </InputGroup>
              </HStack>
            }
            body={
              <Text fontSize="xs">
                Enter the number of days needed to complete this Gig.
              </Text>
            }
          />
        </FormControl>
      )}

      {/* Pricing Plans Table */}
      {formik.values.pricingModel == "plans" ? (
        <Box py={4} px={6}>
          <PricingTable
            totalPlans={formik.values.totalPlans}
            // data={formik.values.pricingTable}
            onUpdate={(data) => formik.setFieldValue("pricingTable", data)}
            isViewOnly={false}
          />
        </Box>
      ) : null}

      {/* Footer */}
      {isEdit && !activeAccordions?.includes(2) ? null : (
        <HStack justifyContent="flex-end" mt={8} py={8} px={6} bg="#f6f6f6">
          <Button
            colorScheme="green"
            bg="brand.primary"
            onClick={() => handlePartialUpdate(4)}
            isLoading={loading}
            fontSize="sm"
          >
            Next
          </Button>
        </HStack>
      )}
    </Box>
  );
}
