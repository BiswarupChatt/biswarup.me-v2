import { Box, Typography } from "@mui/material";
import AvailabilityBadge from "./AvailabilityBadge";
import ButtonComp from "./ButtonComp";

export default function ContactComp() {
  return (
    <>
      <Box
        sx={{
          backgroundColor: (theme) => theme.palette.background.default,
          p: 4,
          borderRadius: "16px",
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <AvailabilityBadge />

        <Typography
          variant="h3"
          component="h2"
          sx={{
            textAlign: "center",
            color: (theme) => theme.palette.text.primary,
            mb: 3,
          }}
        >
          Ready to spark your <br />
          next game-changing idea?
        </Typography>
        <ButtonComp variant="contained" to="/contact">
          Contact Me
        </ButtonComp>
      </Box>
    </>
  );
}
