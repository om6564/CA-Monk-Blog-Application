"use client"

import { useState } from "react"
import BlogList from "@/components/ui/blog-list"
import BlogDetail from "@/components/ui/blog-detail"
import CreateBlog from "@/components/ui/create-blog"

export default function Home() {
  const [selectedBlogId, setSelectedBlogId] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* LEFT PANEL */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-slate-800">
              Blogs
            </h1>
            <span className="text-sm text-slate-500">
              Discover insights
            </span>
          </div>

          <BlogList onSelect={setSelectedBlogId} />
        </aside>

        {/* RIGHT PANEL */}
        <main className="lg:col-span-2 space-y-8">

          {/* Create Blog */}
          <CreateBlog />

          {/* Blog Details */}
          <section className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
            {selectedBlogId ? (
              <BlogDetail blogId={selectedBlogId} />
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-slate-400">
                <div className="text-4xl mb-3">📖</div>
                <p className="text-lg font-medium">
                  Select a blog to read
                </p>
                <p className="text-sm">
                  Click a blog from the left panel
                </p>
              </div>
            )}
          </section>

        </main>

      </div>
    </div>
  )
}
