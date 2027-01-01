import { Box, Typography } from "@mui/material";
import { profile } from "../../data/profile";

export default function AvailabilityBadge() {
  if (!profile.availableForWork) {
    return null;
  }

  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        bgcolor: (theme) => theme.palette.custom.blue.lighter,
        color: "common.black",
        borderRadius: "20px",
        px: 1.5,
        py: 0.75,
        mb: 2,
      }}
    >
      <Box
        sx={{
          bgcolor: (theme) => theme.palette.custom.blue.main,
          width: 10,
          height: 10,
          borderRadius: "50%",
          mr: 1,
        }}
      />
      <Typography variant="body2">Available for work</Typography>
    </Box>
  );
}
