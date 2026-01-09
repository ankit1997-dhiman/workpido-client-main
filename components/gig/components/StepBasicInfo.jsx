// components/GigTitleCategory.tsx
"use client";

import CreateGigPopup from "@/components/CreateGigPopup";
import GigAccordion from "@/components/GigAccordion";
import {
  Box,
  Button,
  Checkbox,
  CheckboxGroup,
  FormControl,
  FormLabel,
  HStack,
  Select,
  Stack,
  Text,
  Textarea,
} from "@chakra-ui/react";

const GigTitleCategory = ({
  formik,
  categories,
  subCategories,
  services = [],
  attributes = [],
  handleAttributeClick,
  loading,
  activeAccordions,
  handlePartialUpdate,
  isEdit,
}) => {
  return (
    <Box pos="relative" overflowY="visible">
      {/* Title */}
      <FormControl py={4} px={6}>
        <CreateGigPopup
          trigger={
            <HStack alignItems="flex-start">
              <FormLabel flex={1}>Title</FormLabel>
              <Textarea
                flex={5}
                noOfLines={2}
                maxLength={70}
                h={20}
                fontSize="xl"
                fontWeight="normal"
                resize="none"
                w="full"
                name="title"
                value={formik.values.title}
                onChange={formik.handleChange}
                placeholder="I will create a professional website..."
                _placeholder={{ fontWeight: "normal" }}
              />
            </HStack>
          }
          body={
            <>
              <Text fontSize="sm" mb={4} fontWeight="semibold">
                Title of your Gig
              </Text>
              <Text fontSize="xs">
                Your kwork's title should clearly summarize the essence of the
                service you are providing. <br />
                The title should reflect what the buyer will receive for exactly
                one kwork without any extra options. If you are creating a kwork
                with different package options, your title should reflect what
                the buyer will receive should they order the Basic package.
              </Text>
            </>
          }
        />
      </FormControl>

      {/* Overview */}
      <FormControl py={4} px={6}>
        <CreateGigPopup
          trigger={
            <HStack alignItems="flex-start">
              <FormLabel flex={1}>Brief Overview</FormLabel>
              <Textarea
                flex={5}
                maxLength={400}
                h={36}
                fontWeight="normal"
                resize="none"
                w="full"
                name="overview"
                value={formik.values.overview}
                onChange={formik.handleChange}
                placeholder="A brief overview about your Gig..."
                _placeholder={{ fontWeight: "normal" }}
              />
            </HStack>
          }
          body={
            <>
              <Text fontSize="sm" mb={4} fontWeight="semibold">
                Brief about your Gig
              </Text>
              <Text fontSize="xs">
                Tell buyers about your Gig in brief. This is often visible to
                Search engines
              </Text>
            </>
          }
        />
      </FormControl>

      {/* Category & Subcategory */}
      <HStack alignItems="flex-start" py={4} px={6}>
        <FormLabel flex={1}>Category</FormLabel>
        <CreateGigPopup
          arrowColor="#FFF"
          trigger={
            <HStack gap={8} flex={5}>
              <FormControl>
                <Select
                  placeholder="Select Category"
                  name="category"
                  onChange={formik.handleChange}
                  value={formik.values.category || ""}
                >
                  {categories?.map((item, key) => (
                    <option key={key} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </Select>
              </FormControl>
              <FormControl>
                <Select
                  placeholder="Select Sub Category"
                  name="subCategory"
                  onChange={formik.handleChange}
                  value={formik.values.subCategory}
                >
                  {subCategories?.map((item, key) => (
                    <option key={key} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </Select>
              </FormControl>
            </HStack>
          }
          body={
            <>
              <Text fontSize="sm" mb={4} fontWeight="semibold">
                Select the category most relevant to your kwork.
              </Text>
              <Text fontSize="xs">
                Selecting the right category makes it easier for buyers to find
                and order your service. With hundreds of categories and
                subcategories on our platform, there's definitely a home for
                your kwork!
              </Text>
            </>
          }
        />
      </HStack>

      {/* Services */}
      {services?.length ? (
        <FormControl w="full" p={6} bgColor="#FFF">
          <HStack>
            <FormLabel flex={1}>Services</FormLabel>
            <Box flex={5}>
              <CheckboxGroup
                defaultValue={[]}
                colorScheme="teal"
                onChange={(values) => formik.setFieldValue("services", values)}
              >
                <Stack direction={["column", "row"]} gap={4}>
                  {services.map((service, key) => (
                    <Checkbox key={key} value={service.value}>
                      {service.label}
                    </Checkbox>
                  ))}
                </Stack>
              </CheckboxGroup>
            </Box>
          </HStack>
        </FormControl>
      ) : null}

      {/* Attributes */}
      {attributes?.length ? (
        <FormControl w="full" p={6} bgColor="#FFF">
          <HStack>
            <FormLabel flex={1}>Attributes</FormLabel>
            <Box flex={5}>
              <Stack direction={["column", "row"]} gap={4}>
                {attributes.map((attributeGroup, gIndex) => (
                  <Stack key={gIndex} direction={["column", "row"]} gap={4}>
                    {attributeGroup.attributes.map((attribute, i) => (
                      <Checkbox
                        key={i}
                        value={attribute.value}
                        onChange={(e) => handleAttributeClick(e.target.value)}
                      >
                        {attribute.label}
                      </Checkbox>
                    ))}
                  </Stack>
                ))}
              </Stack>
            </Box>
          </HStack>
        </FormControl>
      ) : null}

      {isEdit && activeAccordions?.includes(0) ? null : (
        <HStack
          justifyContent={"flex-end"}
          mt={8}
          py={8}
          px={6}
          bgColor={"#f6f6f6"}
        >
          <Button
            colorScheme="green"
            bgColor={"brand.primary"}
            onClick={() => handlePartialUpdate(2)}
            isLoading={loading}
            fontSize={"sm"}
          >
            Next
          </Button>
        </HStack>
      )}
    </Box>
  );
};

export default GigTitleCategory;
