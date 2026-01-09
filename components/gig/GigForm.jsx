"use client";

import useGigForm from "@/hooks/useGigForm";
import { Accordion, Button, Container, HStack } from "@chakra-ui/react";
import StepPricing from "./components/StepPricing";
import StepFaqs from "./components/StepFaqs";
import StepRequirements from "./components/StepRequirements";
import GigTitleCategory from "./components/StepBasicInfo";
import StepDescription from "./components/StepDescription";
import GigAccordion from "../GigAccordion";
import useAuth from "@/hooks/useAuth";
import { useParams } from "next/navigation";
import Loading from "@/app/loading";
import { ConditionalWrapper } from "./components/ConditionalWrapper";

export default function GigForm({ mode }) {
  const { id } = useParams();
  const isEdit = mode === "edit";
  const { user } = useAuth();

  const {
    formik,
    activeStep,
    handlePartialUpdate,
    activeAccordions,
    loading,
    categories,
    subCategories,
    services,
    attributes,
    isEdit: hookIsEdit,
  } = useGigForm(isEdit && id);

  return loading ? (
    <Loading />
  ) : (
    <Container maxW={["full", "3xl", "5xl", "6xl"]}>
      <div className="chakra-container mx-auto">
        <h2 className="py-6 text-2xl font-medium">
          {isEdit ? "Update" : "Create"} a Gig
        </h2>
        <Accordion index={activeAccordions}>
          {/* Step 1 */}
          <ConditionalWrapper step={1} title="Title & Category" isEdit={isEdit}>
            <GigTitleCategory
              formik={formik}
              categories={categories}
              subCategories={subCategories}
              services={services}
              attributes={attributes}
              loading={loading}
              handlePartialUpdate={handlePartialUpdate}
              activeStep={activeStep}
              activeAccordions={activeAccordions}
              isEdit={isEdit}
            />
          </ConditionalWrapper>

          {/* Step 2 */}
          <ConditionalWrapper
            step={2}
            title="Description & Files"
            isDisabled={activeStep < 2}
            isEdit={isEdit}
          >
            <StepDescription
              formik={formik}
              loading={loading}
              handlePartialUpdate={handlePartialUpdate}
              activeStep={activeStep}
              activeAccordions={activeAccordions}
              isEdit={isEdit}
            />
          </ConditionalWrapper>

          {/* Step 3 */}
          <ConditionalWrapper
            step={3}
            title="Pricing"
            isDisabled={activeStep < 3}
            isEdit={isEdit}
          >
            <StepPricing
              formik={formik}
              loading={loading}
              user={user}
              activeStep={activeStep}
              activeAccordions={activeAccordions}
              handlePartialUpdate={handlePartialUpdate}
              isEdit={isEdit}
            />
          </ConditionalWrapper>

          {/* Step 4 */}
          <ConditionalWrapper
            step={4}
            title="Requirements"
            isDisabled={activeStep < 4}
            isEdit={isEdit}
          >
            <StepRequirements
              formik={formik}
              loading={loading}
              activeStep={activeStep}
              activeAccordions={activeAccordions}
              handlePartialUpdate={handlePartialUpdate}
              isEdit={isEdit}
            />
          </ConditionalWrapper>

          {/* Step 5 */}
          <ConditionalWrapper
            step={5}
            title="FAQs"
            isDisabled={activeStep < 5}
            isEdit={isEdit}
          >
            <StepFaqs
              formik={formik}
              loading={loading}
              activeStep={activeStep}
              activeAccordions={activeAccordions}
              handlePartialUpdate={handlePartialUpdate}
            />
          </ConditionalWrapper>
        </Accordion>
      </div>
    </Container>
  );
}
