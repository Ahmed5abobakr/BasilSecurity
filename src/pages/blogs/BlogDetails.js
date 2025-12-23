import React from "react";
import { useParams } from "react-router-dom";
import blogsData from "../../data/blogsData";

export default function BlogDetails() {
  const { slug } = useParams();
  const blog = blogsData.find((b) => b.id === slug);

  if (!blog) {
    return <h2>Article not found</h2>;
  }

  return (
    <section className="page blog-details">
      <div className="container">
        <h2>{blog.title}</h2>
        <img src={blog.image} alt={blog.title} />
        <p>{blog.content}</p>
      </div>
    </section>
  );
}
