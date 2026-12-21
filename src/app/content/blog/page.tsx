import { Suspense } from "react";
import { BlogEditor } from "@/components/blog/BlogEditor";

export const metadata = { title: "Blog · CU Studio" };

export default function BlogPage() {
  return (
    <Suspense fallback={<div className="h-full bg-page" />}>
      <BlogEditor />
    </Suspense>
  );
}
