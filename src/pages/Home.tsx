import { Stack, Card, CardContent, Typography, Button, Box } from "@mui/material";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import blogsData from "../data/blogs";
import type { BlogType } from "../data/blogs";

const Home = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const sortOrder = searchParams.get("sort") || "asc";

  // Compute sorted blogs directly, no setState
  const sortedBlogs: BlogType[] = [...blogsData].sort((a, b) =>
    sortOrder === "asc" ? a.id - b.id : b.id - a.id
  );

  const toggleSort = () => {
    navigate(`/?sort=${sortOrder === "asc" ? "desc" : "asc"}`);
  };

  return (
    <Stack spacing={3}>
      <Box textAlign="right" mb={2}>
        <Button variant="outlined" onClick={toggleSort}>
          Sort {sortOrder === "asc" ? "↓ Descending" : "↑ Ascending"}
        </Button>
      </Box>

      {sortedBlogs.map((blog: BlogType) => (
        <Card key={blog.id} variant="outlined">
          <CardContent>
            <Typography variant="h6" fontWeight={600}>
              {blog.title}
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={1}>
              by {blog.author}
            </Typography>
            <Button
              component={Link}
              to={`/blog/${blog.id}`}
              variant="contained"
              size="small"
            >
              View Details
            </Button>
          </CardContent>
        </Card>
      ))}
    </Stack>
  );
};

export default Home;
