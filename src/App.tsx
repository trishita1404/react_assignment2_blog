import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Container, Typography } from "@mui/material";

import Home from "./pages/Home"
import BlogDetails from "./pages/BlogDetails";
import AuthorPage from "./pages/AuthorPage";
import NotFound from "./pages/NotFound";

const App = () => {
  return (
    <BrowserRouter>
      <Container maxWidth="md" sx={{ py: 5 }}>
        <Typography variant="h3" fontWeight={700} textAlign="center" gutterBottom>
          Blog App
        </Typography>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog/:id" element={<BlogDetails />} />
          <Route path="/author/:authorId" element={<AuthorPage />} />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
};

export default App;
