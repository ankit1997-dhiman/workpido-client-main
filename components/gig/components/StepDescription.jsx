// components/GigDescriptionFiles.tsx
"use client";

import React from "react";
import { Box, Button, HStack, Text } from "@chakra-ui/react";
import CreateGigPopup from "@/components/CreateGigPopup";
import FileDropzone from "@/components/FileDropzone";
import SunEditor from "suneditor-react";
import "suneditor/dist/css/suneditor.min.css";

const StepDescription = ({
  formik,
  loading,
  handlePartialUpdate,
  activeAccordions,
  isEdit,
}) => {
  return (
    <Box>
      {/* Banner Images Upload */}
      <Box py={4} px={6}>
        <Text fontWeight={"semibold"}>Upload Banner Images</Text>
        <FileDropzone
          onUpload={(files) => formik.setFieldValue("banners", files)}
        />
      </Box>

      {/* Description Editor */}
      <CreateGigPopup
        trigger={
          <Box py={4} px={6}>
            <Text fontWeight={"medium"} pb={4}>
              Description
            </Text>
            <SunEditor
              setContents={formik.values.description || ""}
              onChange={(value) => formik.setFieldValue("description", value)}
              height="520px"
              setOptions={{
                buttonList: [["bold", "italic", "list"]],
              }}
            />
          </Box>
        }
        body={
          <>
            <Text fontSize={"sm"} mb={4} fontWeight={"semibold"}>
              Tell buyers about you and your kwork.
            </Text>
            <Text fontSize={"xs"}>
              This is your chance to be creative! What sets you apart from other
              freelancers? Should buyers choose you for your experience,
              specialized knowledge, or something else?
            </Text>
          </>
        }
      />

      {/* Other Attachments */}
      <Box py={4} px={6}>
        <Text fontWeight={"semibold"}>Upload Other Attachments (optional)</Text>
        <FileDropzone
          onUpload={(files) => formik.setFieldValue("attachments", files)}
          accept={"*"}
        />
      </Box>

      {isEdit && !activeAccordions?.includes(1) ? null : (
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
            onClick={() => handlePartialUpdate(3)}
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

export default StepDescription;
