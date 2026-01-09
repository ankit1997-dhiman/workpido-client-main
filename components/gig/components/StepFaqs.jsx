import { Box, Button } from "@chakra-ui/react";

export default function StepFaqs({ formik, isEdit }) {
  return (
    <Box p={6}>
      <Button colorScheme="green" onClick={formik.handleSubmit}>
        Submit Gig
      </Button>
    </Box>
  );
}
