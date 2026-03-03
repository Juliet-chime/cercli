import Typography from "@mui/material/Typography";
import React from "react";
import { SectioTitleProps } from "./type";

const SectionTitle: React.FC<SectioTitleProps> = ({
  title,
  color = "white",
  fontSize = 24,
}) => {
  return (
    <Typography
      variant="h1"
      gutterBottom
      color={color}
      fontSize={fontSize}
      fontWeight={700}
    >
      {title}
    </Typography>
  );
};

export default SectionTitle;
