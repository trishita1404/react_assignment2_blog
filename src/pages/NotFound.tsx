import { Typography, Button, Stack } from "@mui/material";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <Stack
      justifyContent="center"
      alignItems="center"
      spacing={3}
      sx={{ minHeight: "80vh", textAlign: "center", px: 2 }}
    >
      <Typography variant="h1" fontWeight={700} color="error">
        404
      </Typography>
      <Typography variant="h5" fontWeight={600}>
        Page Not Found
      </Typography>
      <Typography variant="body1" color="text.secondary">
        The page you are looking for does not exist.
      </Typography>
      <Button component={Link} to="/" variant="contained" size="large">
        Back to Home
      </Button>
    </Stack>
  );
};

export default NotFound;
