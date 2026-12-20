"use client";

import styles from "./Sections.module.css";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState, useEffect } from "react";

const PULSAR_PREVIEW = "https://pulsarnative.com/blog/blog-preview.json";
const PULSAR_BLOG = "https://pulsarnative.com/blog";

function BlogCard({ post }) {
  return (
    <a
      href={post.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block hover:text-[color:var(--accent-text)]"
    >
      {post.thumbnail && (
        <div className="relative w-full aspect-video overflow-hidden bg-transparent">
          <img
            src={post.thumbnail}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
          />
        </div>
      )}
      <div className="pt-5">
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-3 text-sm text-[color:var(--muted)]">
            <span className="flex items-center gap-1">
              {post.date}
            </span>
            <span className="flex items-center gap-1">
              {post.readingTime} min
            </span>
          </div>
          <ArrowUpRight className="w-3.5 h-3.5 text-[color:var(--muted)] group-hover:text-white transition-colors flex-shrink-0" />
        </div>
        <h3 className="text-xl font-semibold text-white group-hover:text-white mb-2 transition-colors leading-snug line-clamp-2">
          {post.title}
        </h3>
        <p className="text-sm text-[color:var(--muted)] leading-relaxed line-clamp-2 mb-3">
          {post.description}
        </p>
        {post.author && (
          <div className="flex items-center gap-1.5 text-sm text-[color:var(--muted)]">
            {post.author}
          </div>
        )}
      </div>
    </a>
  );
}

export default function BlogPreview() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(PULSAR_PREVIEW)
      .then((r) => r.ok ? r.json() : [])
      .then((data) => {
        if (Array.isArray(data)) setPosts(data.slice(0, 3));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="blog" className={styles.blogPreview}>
      <div className={styles.inner}>
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <p className={styles.label}>

            Latest Posts
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <h2 className={styles.heading}>
              From the Pulsar blog.
            </h2>
            <a
              href={PULSAR_BLOG}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[color:var(--muted)] hover:text-white transition-colors flex-shrink-0"
            >
              View all posts
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>

        {!loading && posts.length === 0 && (
          <p className="text-[color:var(--muted)]">The latest posts couldn’t load. Visit the blog to read them.</p>
        )}
        <div className={styles.posts}>
          {loading && posts.length === 0 &&
            [0, 1, 2].map((i) => (
              <div key={i} className="h-72 bg-white/[0.04] border border-white/[0.08] animate-pulse" aria-hidden="true" />
            ))}
          {posts.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <BlogCard post={post} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
