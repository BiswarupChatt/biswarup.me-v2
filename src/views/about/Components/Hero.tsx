import { Avatar, Box, Button, Typography } from "@mui/material";
import { profile } from "../../../data/profile";
import { texts } from "../../../data/texts";
import RichText from "../../../global/components/RichText";
import { assetUrl } from "../../../utils/assets";
import { useState } from "react";

export default function Hero() {
  const [showFullText, setShowFullText] = useState(false);

  const toggleReadMore = () => setShowFullText((prev) => !prev);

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
        From Vision to Code:{" "}
        <Box
          component="span"
          sx={{ color: (theme) => theme.palette.custom.blue.text }}
        >
          My Journey of Transformation
        </Box>
      </Typography>

      {(showFullText ? texts.aboutStory : texts.aboutStory.slice(0, 1)).map(
        (paragraph) => (
          <RichText
            key={paragraph}
            text={paragraph}
            sx={{ mt: 2, textAlign: "justify" }}
          />
        )
      )}

      <Button
        onClick={toggleReadMore}
        aria-expanded={showFullText}
        sx={{ mt: 2 }}
        variant="outlined"
      >
        {showFullText ? "Read Less" : "Read More"}
      </Button>
    </>
  );
}
