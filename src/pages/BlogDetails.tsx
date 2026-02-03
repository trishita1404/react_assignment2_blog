import { useParams, Link } from "react-router-dom";
import { Box, Typography, Button, Stack } from "@mui/material";
import blogsData from "../data/blogs";
import type { BlogType } from "../data/blogs";

const BlogDetails = () => {
  const { id } = useParams<{ id: string }>();
  const blogId = Number(id);

  const blog: BlogType | undefined = blogsData.find((b) => b.id === blogId);

  if (!blog) {
    return (
      <Box textAlign="center" mt={5}>
        <Typography variant="h5" color="error" gutterBottom>
          Blog not found
        </Typography>
        <Button component={Link} to="/" variant="contained">
          Go Back Home
        </Button>
      </Box>
    );
  }

  return (
    <Stack spacing={3} mt={3}>
      <Typography variant="h4" fontWeight={600}>
        {blog.title}
      </Typography>
      <Typography variant="subtitle1" color="text.secondary">
        by <Link to={`/author/${blog.authorId}`}>{blog.author}</Link>
      </Typography>
      <Typography variant="body1">{blog.content}</Typography>
      <Button component={Link} to="/" variant="contained">
        Back to Home
      </Button>
    </Stack>
  );
};

export default BlogDetails;
