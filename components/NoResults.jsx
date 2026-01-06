import { Box, Text } from "@chakra-ui/react";
import React from "react";

export const NoResults = () => {
  return (
    <Box mt={6} p={4} rounded={4} w="full" bgColor="#fff" boxShadow="base">
      <Text fontSize="xs" textAlign="center">
        We could not find any Gigs with your applied filters. Please consider
        changing or removing your filters.
      </Text>
    </Box>
  );
};
