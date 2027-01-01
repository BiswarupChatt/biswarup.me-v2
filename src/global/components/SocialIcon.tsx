import { Box, IconButton } from "@mui/material";
import { emailLink, socialLinks } from "../contactLinks";

export default function SocialIcon() {
  return (
    <Box sx={{ display: "flex", gap: 1 }}>
      {[...socialLinks, emailLink].map(({ label, href, Icon }) => (
        <IconButton
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          sx={{
            color: (theme) => theme.palette.text.secondary,
            "&:hover": {
              color: (theme) => theme.palette.primary.main,
            },
          }}
        >
          <Icon />
        </IconButton>
      ))}
    </Box>
  );
}
