"use client"

import { useQuery } from "@tanstack/react-query"
import { getBlogById } from "@/lib/blogs"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"

export default function BlogDetail({ blogId }: { blogId: number }) {
  const { data, isLoading } = useQuery({
    queryKey: ["blog", blogId],
    queryFn: () => getBlogById(blogId),
    enabled: !!blogId,
  })

  /* ---------- Empty State ---------- */
  if (!blogId) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-400 py-24">
        <span className="text-4xl mb-3">📖</span>
        <p className="text-lg font-medium">Select a blog</p>
        <p className="text-sm">Choose one from the left panel</p>
      </div>
    )
  }

  /* ---------- Loading State (Animated) ---------- */
  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="space-y-5"
      >
        <Skeleton className="h-64 w-full rounded-xl" />
        <Skeleton className="h-7 w-2/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
      </motion.div>
    )
  }

  if (!data) return null

  /* ---------- Blog Detail ---------- */
  return (
    <motion.article
      key={data.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="space-y-6"
    >
      {/* Cover Image */}
      <div className="overflow-hidden rounded-xl shadow">
        <img
          src={data.coverImage}
          alt={data.title}
          className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>

      {/* Meta Info */}
      <div className="space-y-3">
        <div className="flex gap-2 flex-wrap">
          {data.category?.map((cat: string) => (
            <Badge
              key={cat}
              className="bg-indigo-50 text-indigo-600 border border-indigo-200"
            >
              {cat}
            </Badge>
          ))}
        </div>

        <h1 className="text-3xl font-bold text-slate-800 leading-tight">
          {data.title}
        </h1>

        <p className="text-sm text-slate-500">
          {new Date(data.date).toDateString()}
        </p>
      </div>

      {/* Content */}
      <p className="text-slate-600 leading-relaxed whitespace-pre-line">
        {data.content}
      </p>
    </motion.article>
  )
}
