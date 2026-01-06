import { Box, Skeleton, SkeletonText, Stack } from "@chakra-ui/react";

const GigCardSkeleton = ({}) => {
  return (
    <Box bg="white" rounded="md" boxShadow="base" overflow="hidden" w="full">
      {/* Image */}
      <Skeleton h={"180px"} w="full" />

      <Box p={4}>
        <Stack spacing={3}>
          {/* Title */}
          <SkeletonText noOfLines={2} spacing={2} />

          {/* Meta info */}
          <Skeleton h="14px" w="40%" />

          {/* Price + Button */}
          <Stack direction="row" justify="space-between" align="center" pt={2}>
            <Skeleton h="20px" w="60px" />
            <Skeleton h="36px" w="90px" rounded="md" />
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
};

export default GigCardSkeleton;
