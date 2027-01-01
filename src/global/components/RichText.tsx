import { Typography, TypographyProps } from "@mui/material";
import { fillPlaceholders } from "../../data/texts";

interface RichTextProps extends Omit<TypographyProps, "children"> {
  text: string;
}

// A paragraph from texts.json: fills {placeholders} and renders **bold**.
export default function RichText({ text, ...props }: RichTextProps) {
  const filled = fillPlaceholders(text);

  if (filled === null) {
    return null;
  }

  return (
    <Typography variant="h6" component="p" {...props}>
      {filled
        .split("**")
        .map((part, index) => (index % 2 ? <b key={index}>{part}</b> : part))}
    </Typography>
  );
}
