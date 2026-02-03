import { useParams, Link, useSearchParams } from "react-router-dom";
import { Box, Typography, Button, Stack } from "@mui/material";
import blogsData from "../data/blogs";
import type { BlogType } from "../data/blogs"; // type-only import

const AuthorPage = () => {
  const { authorId } = useParams<{ authorId: string }>();
  const [searchParams] = useSearchParams();
  const sortOrder = searchParams.get("sort"); // "asc" or "desc"

  // Filter blogs by authorId and convert to type-safe array
  let authorBlogs = blogsData.filter(
    (b) => b.authorId.toString() === authorId
  ) as BlogType[];

  // Apply sorting if requested
  if (sortOrder === "asc") {
    authorBlogs = authorBlogs.sort((a, b) => a.id - b.id);
  } else if (sortOrder === "desc") {
    authorBlogs = authorBlogs.sort((a, b) => b.id - a.id);
  }

  // If no blogs found for this author
  if (authorBlogs.length === 0) {
    return (
      <Box textAlign="center" mt={5}>
        <Typography variant="h5" color="error" gutterBottom>
          No blogs found for this author
        </Typography>
        <Button component={Link} to="/" variant="contained">
          Go Back Home
        </Button>
      </Box>
    );
  }

  return (
    <Stack spacing={3} mt={3}>
      <Typography variant="h4" fontWeight={600} textAlign="center">
        Blogs by {authorBlogs[0].author}
      </Typography>

      {authorBlogs.map((blog) => (
        <Box
          key={blog.id}
          p={3}
          sx={{ border: "1px solid #ddd", borderRadius: 2 }}
        >
          <Typography variant="h5">{blog.title}</Typography>
          <Button
            component={Link}
            to={`/blog/${blog.id}`}
            variant="outlined"
            sx={{ mt: 1 }}
          >
            View Details
          </Button>
        </Box>
      ))}

      <Box textAlign="center" mt={3}>
        <Button component={Link} to="/" variant="contained">
          Back to Home
        </Button>
      </Box>
    </Stack>
  );
};

export default AuthorPage;


