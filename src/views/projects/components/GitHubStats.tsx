import { useEffect, useState } from "react";
import { Typography } from "@mui/material";
import { loadGitHubSummary } from "../../../utils/gitHub";

interface GitHubStatsProps {
  links: [frontend?: string | null, backend?: string | null];
}

// Optional extra: shows nothing while loading or if GitHub can't be reached.
export default function GitHubStats({ links }: GitHubStatsProps) {
  const [codeLink, backendCodeLink] = links;
  const [summary, setSummary] = useState<string | null>(null);

  useEffect(() => {
    let isCurrent = true;

    loadGitHubSummary([codeLink, backendCodeLink]).then((result) => {
      if (isCurrent) {
        setSummary(result);
      }
    });

    return () => {
      isCurrent = false;
    };
  }, [codeLink, backendCodeLink]);

  return summary ? (
    <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
      {summary}
    </Typography>
  ) : null;
}
