import { Box, Typography } from "@mui/material";
import { texts } from "../../../data/texts";
import RichText from "../../../global/components/RichText";
import ButtonComp from "../../../global/components/ButtonComp";

export default function AboutMe() {
  return (
    <Box sx={{ mb: 5, display: "flex", flexDirection: "column" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Box
          sx={{
            backgroundColor: (theme) => theme.palette.custom.blue.main,
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            mr: 1,
          }}
        />
        <Typography
          variant="h6"
          component="h2"
          fontWeight="bold"
          textAlign="center"
        >
          About Me
        </Typography>
      </Box>
      <RichText text={texts.homeAbout} sx={{ textAlign: "justify" }} />
      <Box sx={{ mx: "auto", mt: 2 }}>
        <ButtonComp variant="outlined" to="/about">
          Read More
        </ButtonComp>
      </Box>
    </Box>
  );
}
