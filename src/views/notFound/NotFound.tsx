import { Typography } from "@mui/material";
import ButtonComp from "../../global/components/ButtonComp";
import PageMeta from "../../global/components/PageMeta";
import WrapperComp from "../../global/components/WrapperComp";

export default function NotFound() {
  return (
    <>
      <PageMeta
        title="Page not found"
        description="This page does not exist."
        noIndex
      />
      <WrapperComp sx={{ textAlign: "center", py: 8 }}>
        <Typography variant="h3" component="h1" fontWeight="bold">
          Page not found
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 2, mb: 3 }}>
          The page you are looking for doesn&apos;t exist or has moved.
        </Typography>
        <ButtonComp to="/">Back to Home</ButtonComp>
      </WrapperComp>
    </>
  );
}
