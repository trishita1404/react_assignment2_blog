export interface BlogType {
  id: number;
  title: string;
  content: string;
  author: string;
  authorId: number;
}

const blogs: BlogType[] = [
  {
    id: 1,
    title: "Getting Started with React",
    content:
      "React is a powerful JavaScript library for building user interfaces. It helps you create reusable components and manage UI state efficiently.",
    author: "John Doe",
    authorId: 101,
  },
  {
    id: 2,
    title: "Understanding TypeScript",
    content:
      "TypeScript adds static typing to JavaScript. It helps catch errors early and improves code readability and maintainability.",
    author: "Jane Smith",
    authorId: 102,
  },
  {
    id: 3,
    title: "Why Developers Love Material UI",
    content:
      "Material UI provides beautifully designed React components that help you build modern and responsive user interfaces quickly.",
    author: "John Doe",
    authorId: 101,
  },
  {
    id: 4,
    title: "React Router Made Simple",
    content:
      "React Router allows you to create dynamic routing in React applications. It helps build single-page applications with multiple views.",
    author: "Emily Clark",
    authorId: 103,
  },
  {
    id: 5,
    title: "State Management in React",
    content:
      "Managing state properly is key in React apps. You can use useState, useReducer, or external libraries like Redux and Zustand.",
    author: "Jane Smith",
    authorId: 102,
  },
];

export default blogs;
