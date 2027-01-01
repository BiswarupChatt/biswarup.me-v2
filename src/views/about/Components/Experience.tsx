import { JSX, useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";
import CodeIcon from "@mui/icons-material/Code";
import DesignServicesIcon from "@mui/icons-material/DesignServices";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import TerminalIcon from "@mui/icons-material/Terminal";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import CoPresentIcon from "@mui/icons-material/CoPresent";
import { developerJobs, experiences } from "../../../data/experience";
import {
  formatExperienceDate,
  formatTotalYearsInWords,
} from "../../../utils/experienceDate";

// Icon map for dynamic rendering
const iconMap: Record<string, JSX.Element> = {
  terminal: <TerminalIcon />,
  code: <CodeIcon />,
  learning: <AutoStoriesIcon />,
  design: <DesignServicesIcon />,
  trendingUp: <TrendingUpIcon />,
  creativeHead: <CoPresentIcon />,
};

export default function Experience() {
  const [showAll, setShowAll] = useState(false);

  // Display the first 3 experiences or all if showAll is true
  const displayedExperiences = showAll ? experiences : experiences.slice(0, 3);

  return (
    <Box sx={{ my: 5, display: "flex", flexDirection: "column" }}>
      {/* Header */}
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
          Experience
        </Typography>
      </Box>
      <Typography color="text.secondary" textAlign="center" sx={{ mb: 3 }}>
        Professional development experience:{" "}
        <b>{formatTotalYearsInWords(developerJobs)}</b>
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {displayedExperiences.map((exp, index) => (
          <Box
            key={index}
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "40px 1fr", sm: "1fr 52px 1fr" },
              gap: { xs: 2, sm: 3 },
              alignItems: "start",
            }}
          >
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                display: { xs: "none", sm: "block" },
                pt: 1,
                textAlign: "right",
              }}
            >
              {formatExperienceDate(exp.startMonth, exp.endMonth)}
            </Typography>
            <Box
              sx={{
                position: "relative",
                display: "flex",
                justifyContent: "center",
                minHeight: "100%",
              }}
            >
              <Box
                sx={{
                  bgcolor: (theme) => theme.palette.custom.blue.main,
                  color: "common.white",
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 1,
                }}
              >
                {(exp.icon && iconMap[exp.icon]) || <WorkIcon />}
              </Box>
              {index < displayedExperiences.length - 1 && (
                <Box
                  sx={{
                    position: "absolute",
                    top: 40,
                    bottom: -24,
                    width: "2px",
                    bgcolor: "divider",
                  }}
                />
              )}
            </Box>
            <Box sx={{ py: 0.5 }}>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ display: { xs: "block", sm: "none" }, mb: 0.5 }}
              >
                {formatExperienceDate(exp.startMonth, exp.endMonth)}
              </Typography>
              <Typography variant="h6" component="h3">
                {exp.title}
              </Typography>
              {exp.company && (
                <Typography
                  variant="subtitle1"
                  component="p"
                  color="textSecondary"
                >
                  {exp.company}
                </Typography>
              )}
              {exp.description && (
                <Typography variant="body2" sx={{ mt: 1 }}>
                  {exp.description}
                </Typography>
              )}
            </Box>
          </Box>
        ))}
      </Box>

      {/* Show More / Show Less Button */}
      <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
        <Button
          variant="text"
          onClick={() => setShowAll(!showAll)}
          aria-expanded={showAll}
          endIcon={
            showAll ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />
          }
        >
          {showAll ? "Show Less" : "Show More"}
        </Button>
      </Box>
    </Box>
  );
}
