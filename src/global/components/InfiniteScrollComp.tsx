import React from "react";
import { Box } from "@mui/material";
import { keyframes } from "@mui/material/styles";
import { Technology, technologies } from "../../data/technologies";
import { assetUrl } from "../../utils/assets";

const TechCard: React.FC<{ item: Technology }> = ({ item }) => (
  <Box
    component="li"
    sx={{
      minWidth: 120,
      height: 30,
      px: 1.5,
      backgroundColor: (theme) => theme.palette.secondary.main,
      margin: "0 8px",
      borderRadius: 15,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      whiteSpace: "nowrap",
      fontSize: "14px",
      flexShrink: 0,
    }}
  >
    <img
      src={assetUrl(item.icon)}
      alt=""
      style={{ marginRight: 8, width: "15px" }}
    />
    {item.name}
  </Box>
);

const scroll = keyframes`
  to { transform: translateX(-50%); }
`;

const reducedMotion = "@media (prefers-reduced-motion: reduce)";

const listSx = { display: "flex", listStyle: "none", m: 0, p: 0 } as const;

// Two identical lists sit side by side; moving by half the track loops seamlessly.
const InfiniteScrollComp: React.FC = () => (
  <Box sx={{ width: "95vw", overflow: "hidden", padding: "16px 0" }}>
    <Box
      sx={{
        display: "flex",
        width: "max-content",
        animation: `${scroll} 45s linear infinite`,
        [reducedMotion]: { animation: "none", width: "100%" },
      }}
    >
      <Box
        component="ul"
        aria-label="Technologies I work with"
        sx={{
          ...listSx,
          [reducedMotion]: {
            flexWrap: "wrap",
            justifyContent: "center",
            rowGap: 1,
          },
        }}
      >
        {technologies.map((item) => (
          <TechCard key={item.name} item={item} />
        ))}
      </Box>
      <Box
        component="ul"
        aria-hidden
        sx={{ ...listSx, [reducedMotion]: { display: "none" } }}
      >
        {technologies.map((item) => (
          <TechCard key={item.name} item={item} />
        ))}
      </Box>
    </Box>
  </Box>
);

export default InfiniteScrollComp;
