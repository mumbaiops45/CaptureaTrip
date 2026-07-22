import { notFound } from "next/navigation";
import { getAllBlogSlugs, getBlogBySlug, getRelatedBlogs } from "@/data/blogs";
import BlogDetailClient from "./BlogDetailClient";

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) return {};

  return {
    title: blog.title,
    description: blog.excerpt,
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      images: [blog.image],
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) notFound();

  const related = getRelatedBlogs(slug, 3);

  return <BlogDetailClient blog={blog} related={related} />;
}