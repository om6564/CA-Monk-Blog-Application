import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Blog } from "@/types/blog"

export default function BlogCard({
  blog,
  onSelect,
}: {
  blog: Blog
  onSelect: (id: number) => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      whileHover={{ scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
    >
      <Card
        onClick={() => onSelect(blog.id)}
        className="cursor-pointer border border-slate-200 hover:border-indigo-500 hover:shadow-lg transition"
      >
        <CardContent className="p-5 space-y-3">
          <div className="flex gap-2 flex-wrap">
            {blog.category.map((cat) => (
              <Badge
                key={cat}
                className="bg-indigo-50 text-indigo-600 border border-indigo-200"
              >
                {cat}
              </Badge>
            ))}
          </div>

          <h2 className="text-lg font-semibold text-slate-800">
            {blog.title}
          </h2>

          <p className="text-sm text-slate-500">
            {blog.description}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  )
}
