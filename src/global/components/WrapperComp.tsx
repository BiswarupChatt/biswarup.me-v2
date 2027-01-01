import { Box, BoxProps } from "@mui/material";

const WrapperComp: React.FC<BoxProps> = ({ children, sx, ...rest }) => {
  return (
    <Box
      {...rest}
      sx={[
        { height: "auto", width: "100%", p: "20px" },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {children}
    </Box>
  );
};

export default WrapperComp;
