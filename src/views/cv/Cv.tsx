import { Box, Typography } from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import cvPreview from "../../generated/cv-preview.webp";
import { assetUrl } from "../../utils/assets";
import ButtonComp from "../../global/components/ButtonComp";
import PageMeta from "../../global/components/PageMeta";
import WrapperComp from "../../global/components/WrapperComp";
import { profile } from "../../data/profile";

export default function Cv() {
  return (
    <WrapperComp>
      <PageMeta
        title="CV"
        description={`View or download the CV of ${profile.name}, ${profile.jobTitle}.`}
      />
      <Typography
        variant="h3"
        component="h1"
        fontWeight="bold"
        textAlign="center"
        sx={{
          mb: 1,
          color: (theme) => theme.palette.custom.blue.text,
        }}
      >
        Curriculum Vitae
      </Typography>

      <Box
        sx={{
          width: "100%",
          maxWidth: "750px",
          mb: 3,
          mx: "auto",
          border: "1px solid #e0e0e0",
          borderRadius: 1,
          overflow: "hidden",
        }}
      >
        <img
          src={cvPreview}
          alt={`Preview of ${profile.name}'s CV. Use the download button below for the PDF version.`}
          style={{
            width: "100%",
            height: "auto",
            display: "block",
          }}
        />
      </Box>

      <Box sx={{ display: "flex", justifyContent: "center", width: "100%" }}>
        <ButtonComp
          href={assetUrl(profile.cv)}
          download={`${profile.name.replace(/ /g, "_")}_CV.pdf`}
          startIcon={<DownloadIcon />}
          sx={{ px: 3 }}
        >
          Download CV (PDF)
        </ButtonComp>
      </Box>
    </WrapperComp>
  );
}
