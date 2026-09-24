"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import type { Article } from "@/types/portfolio"
import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"
import { getLocalizedText } from "@/lib/localized-text"

export default function ArticlePage() {
  const { t, locale } = useLanguage()
  const params = useParams()
  const router = useRouter()
  const [article, setArticle] = useState<Article | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadArticle = async () => {
      try {
        const res = await fetch(`/api/portfolio/articles/${params.slug}`)
        if (res.ok) {
          const data = await res.json()
          setArticle(data)
        } else {
          router.push("/")
        }
      } catch (error) {
        console.error("Error loading article:", error)
        router.push("/")
      } finally {
        setLoading(false)
      }
    }

    loadArticle()
  }, [params.slug, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="mx-auto h-px w-16 animate-pulse bg-ink" />
          <p className="text-muted-foreground">{(t("loading" as any) as string) || "Loading..."}</p>
        </div>
      </div>
    )
  }

  if (!article) {
    return null
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Article Content */}
      <article className="shell max-w-4xl pb-[var(--space-xl)] pt-[calc(3.5rem+var(--space-lg))]">
        {/* Cover Image */}
        {article.coverImage && (
          <div className="mb-8 sm:mb-12 -mx-4 sm:mx-0">
            <img
              src={article.coverImage}
              alt={typeof article.title === 'string' ? article.title : getLocalizedText(article.title, locale)}
              className="w-full h-64 sm:h-96 object-cover"
            />
          </div>
        )}

        {/* Article Header */}
        <div className="mb-8 sm:mb-12">
          {/* Category */}
          {article.category && (
            <div className="mb-4">
              <span className="label text-ink-3">
                {article.category}
              </span>
            </div>
          )}

          {/* Title */}
          <h1 className="headline text-[length:var(--step-3)] mb-4 sm:mb-6">
            {getLocalizedText(article.title, locale)}
          </h1>

          {/* Excerpt */}
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-6">
            {getLocalizedText(article.excerpt, locale)}
          </p>

          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-sm text-muted-foreground">
            <time>{new Date(article.publishedAt).toLocaleDateString(locale === "pt" ? "pt-BR" : "en-US", {
              day: "numeric",
              month: "long",
              year: "numeric"
            })}</time>
            <span>•</span>
            <span>{article.readTime} {t("readTime")}</span>
          </div>

          {/* Tags */}
          {article.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-6">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="label border border-line px-2 py-1 text-ink-2"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="border-t border-border mb-8 sm:mb-12"></div>

        {/* Article Content */}
        <div
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: getLocalizedText(article.content, locale) }}
        />

        {/* Divider */}
        <div className="border-t border-border mt-12 sm:mt-16 mb-8"></div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="label inline-flex min-h-11 items-center gap-2 border border-line px-4 hover:border-ink"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {t("backToHome")}
          </Link>

          <div className="text-sm text-muted-foreground">
            {t("updatedOn")} {new Date(article.updatedAt).toLocaleDateString(locale === "pt" ? "pt-BR" : "en-US")}
          </div>
        </div>
      </article>
    </div>
  )
}

