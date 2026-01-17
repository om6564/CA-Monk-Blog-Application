"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createBlog } from "@/lib/blogs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"
import { motion } from "framer-motion"

export default function CreateBlog() {
  const queryClient = useQueryClient()

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [content, setContent] = useState("")

  const mutation = useMutation({
    mutationFn: createBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] })
      setTitle("")
      setDescription("")
      setContent("")
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    mutation.mutate({
      title,
      description,
      content,
      category: ["TECH"],
      coverImage:
        "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg",
      date: new Date().toISOString(),
    })
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-5"
    >
      {/* Header */}
      <div className="space-y-1">
        <h2 className="text-xl font-semibold text-slate-800">
          ✍️ Create New Blog
        </h2>
        <p className="text-sm text-slate-500">
          Share your thoughts with the community
        </p>
      </div>

      {/* Title */}
      <Input
        placeholder="Blog title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="focus-visible:ring-indigo-500"
        required
      />

      {/* Description */}
      <Input
        placeholder="Short description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="focus-visible:ring-indigo-500"
        required
      />

      {/* Content */}
      <Textarea
        placeholder="Write full blog content..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={6}
        className="focus-visible:ring-indigo-500"
        required
      />

      {/* Submit Button (Micro-interaction) */}
      <motion.div whileTap={{ scale: 0.97 }}>
        <Button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 transition-colors"
          disabled={mutation.isPending}
        >
          {mutation.isPending ? "Publishing..." : "Publish Blog"}
        </Button>
      </motion.div>
    </motion.form>
  )
}
