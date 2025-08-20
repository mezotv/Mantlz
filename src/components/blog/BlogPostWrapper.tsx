"use client";

import { useParams } from "react-router";
import BlogPostClient from "./BlogPostClient";

export default function BlogPostWrapper() {
  const { slug } = useParams<{ slug: string }>();
  
  if (!slug) {
    return <div>Blog post not found</div>;
  }
  
  return <BlogPostClient slug={slug} />;
}