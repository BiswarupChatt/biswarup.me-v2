import { Avatar, Box, Typography } from "@mui/material";
import { profile } from "../../../data/profile";
import { texts } from "../../../data/texts";
import RichText from "../../../global/components/RichText";
import { assetUrl } from "../../../utils/assets";
import SocialIcon from "../../../global/components/SocialIcon";

import ButtonComp from "../../../global/components/ButtonComp";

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
        sx={{ width: { xs: "100%", md: "80%" } }}
      >
        Let Me{" "}
        <Box
          component="span"
          sx={{ color: (theme) => theme.palette.custom.blue.text }}
        >
          Take Care of Your{" "}
        </Box>
        Web Apps
      </Typography>
      <RichText
        text={texts.homeIntro}
        sx={{ width: { xs: "100%", md: "80%" }, mt: 2, textAlign: "justify" }}
      />
      <Box
        sx={{
          display: "flex",
          gap: 1,
          mt: 2,
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <SocialIcon />
        <ButtonComp variant="outlined" sx={{ minWidth: "150px" }} to="/cv">
          My CV
        </ButtonComp>
      </Box>
    </>
  );
}
