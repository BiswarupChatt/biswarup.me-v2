import { Avatar, Box, Typography } from "@mui/material";
import { profile } from "../../../data/profile";
import { texts } from "../../../data/texts";
import RichText from "../../../global/components/RichText";
import { assetUrl } from "../../../utils/assets";

export default function Hero() {
  return (
    <>
      <Box sx={{ mb: 4 }}>
        <Avatar
          src={assetUrl(profile.photo)}
          alt={profile.name}
          sx={{ width: "80px", height: "80px" }}
        />
      </Box>
      <Typography
        variant="h3"
        component="h1"
        fontWeight="bold"
        textAlign="left"
        sx={{
          width: { xs: "100%", md: "80%" },
        }}
      >
        Stuff I’ve{" "}
        <Box
          component="span"
          sx={{ color: (theme) => theme.palette.custom.blue.text }}
        >
          Built{" "}
        </Box>
      </Typography>
      <RichText
        text={texts.projectsIntro}
        sx={{ mt: 2, textAlign: "justify" }}
      />
    </>
  );
}
