import React, { useState } from "react";
import { Box, Chip, Typography, Card, CardContent } from "@mui/material";
import Grid from "@mui/material/Grid2";
import CardMedia from "@mui/material/CardMedia";
import { projects, projectTechnologies } from "../../../data/projects";
import { technologyIcon } from "../../../data/technologies";
import ButtonComp from "../../../global/components/ButtonComp";
import { assetUrl } from "../../../utils/assets";
import GitHubStats from "./GitHubStats";

const ProjectShowcase: React.FC = () => {
  const [technology, setTechnology] = useState<string | null>(null);
  const visibleProjects = technology
    ? projects.filter((project) => project.technologies.includes(technology))
    : projects;

  return (
    <>
      <Box
        role="group"
        aria-label="Filter projects by technology"
        sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 5 }}
      >
        {[null, ...projectTechnologies].map((option) => (
          <Chip
            key={option ?? "All"}
            label={option ?? "All"}
            color="primary"
            variant={technology === option ? "filled" : "outlined"}
            aria-pressed={technology === option}
            onClick={() => setTechnology(option)}
          />
        ))}
      </Box>
      <Grid container spacing={3} justifyContent="center" sx={{ mt: 3 }}>
        {visibleProjects.map((project) => (
          <Grid
            size={{ xs: 12, sm: 6, md: 4 }}
            sx={{ display: "flex" }}
            key={project.name}
          >
            <Card
              sx={{
                maxWidth: 345,
                mx: "auto",
                "&:hover": { boxShadow: 6 },
              }}
            >
              {/* Image with Overlay */}
              <Box sx={{ position: "relative" }}>
                <CardMedia
                  component="img"
                  height="200" // Fixed height for consistency, adjust as needed
                  image={assetUrl(project.image)}
                  alt={`Screenshot of ${project.name}`}
                  sx={{ objectFit: "cover" }} // Ensure image fills space
                />
                {project.liveLink && (
                  <>
                    <Box
                      sx={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        backgroundColor: "rgba(0, 0, 0, 0.3)",
                        transition: "background-color 0.3s",
                        "&:hover": {
                          backgroundColor: "rgba(0, 0, 0, 0.6)",
                        },
                      }}
                    />
                    <ButtonComp
                      variant="contained"
                      href={project.liveLink}
                      target="_blank"
                      sx={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        opacity: 0.9,
                        color: "common.white",
                        backgroundColor: (theme) =>
                          theme.palette.custom.blue.light,
                        "&:hover": {
                          opacity: 1,
                          backgroundColor: (theme) =>
                            theme.palette.custom.blue.dark,
                        },
                      }}
                    >
                      Live Preview
                    </ButtonComp>
                  </>
                )}
              </Box>

              {/* Card Content */}
              <CardContent>
                <Typography variant="h5" component="h2" fontWeight="bold">
                  {project.name}
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ my: 1 }}
                >
                  {project.description}
                </Typography>
                <Box
                  component="ul"
                  aria-label="Technologies used"
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 0.75,
                    listStyle: "none",
                    p: 0,
                    my: 1.5,
                  }}
                >
                  {project.technologies.map((name) => {
                    const icon = technologyIcon(name);
                    return (
                      <li key={name}>
                        <Chip
                          size="small"
                          label={name}
                          icon={
                            icon ? (
                              <img src={icon} alt="" width={14} />
                            ) : undefined
                          }
                        />
                      </li>
                    );
                  })}
                </Box>
                <GitHubStats
                  links={[project.codeLink, project.backendCodeLink]}
                />
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {project.codeLink && (
                    <ButtonComp
                      variant="outlined"
                      href={project.codeLink}
                      target="_blank"
                      size="small"
                    >
                      Frontend Code
                    </ButtonComp>
                  )}
                  {project.backendCodeLink && (
                    <ButtonComp
                      variant="outlined"
                      href={project.backendCodeLink}
                      target="_blank"
                      size="small"
                    >
                      Backend Code
                    </ButtonComp>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default ProjectShowcase;
