import { Box, Button, HStack } from "@chakra-ui/react";
import SunEditor from "suneditor-react";

export default function StepRequirements({
  formik,
  activeAccordions,
  loading,
  handlePartialUpdate,
  isEdit,
}) {
  return (
    <Box p={6}>
      <SunEditor
        height="300px"
        setContents={formik.values.requirements || ""}
        onChange={(v) => formik.setFieldValue("requirements", v)}
      />
      {!isEdit && !activeAccordions?.includes(4) && (
        <HStack justifyContent="flex-end" mt={8} py={8} px={6} bg="#f6f6f6">
          <Button
            colorScheme="green"
            bg="brand.primary"
            onClick={() => handlePartialUpdate(5)}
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
