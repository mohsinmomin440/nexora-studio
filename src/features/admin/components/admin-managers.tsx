"use client";

import { useState, useTransition } from "react";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { PaginationControls } from "@/components/ui/pagination-controls";
import {
  adminDeleteArticleAction,
  adminDeleteToolAction,
  adminToggleArticlePublishAction,
  adminUpdateFeedbackStatusAction,
  adminUpdateSubscriptionAction,
  adminUpdateUserAction,
  adminUpsertArticleAction,
  adminUpsertToolAction,
} from "@/features/admin/actions";
import {
  ToolErrorBanner,
  ToolField,
  ToolInput,
  ToolSelect,
  ToolTextarea,
} from "@/features/tools/components/tool-ui";
import type {
  ArticleRow,
  FeedbackRow,
  ManagedToolRow,
  ProfileRow,
  SubscriptionRow,
} from "@/types/database";

interface PaginationProps {
  totalCount?: number;
  currentPage?: number;
  totalPages?: number;
}

export function AdminUsersManager({
  users,
  totalCount,
  currentPage = 1,
  totalPages = 1,
}: { users: ProfileRow[] } & PaginationProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  return (
    <GlassCard variant="strong" className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-xl font-bold text-[var(--nexora-text)]">
          User Management ({totalCount ?? users.length})
        </h1>
      </div>

      {error && <ToolErrorBanner message={error} />}

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[var(--nexora-border)] text-xs text-[var(--nexora-muted)] uppercase">
            <tr>
              <th className="py-3 pr-4">User</th>
              <th className="py-3 pr-4">Role</th>
              <th className="py-3 pr-4">Plan</th>
              <th className="py-3 pr-4">AI Used</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--nexora-border)]/50">
            {users.map((u) => (
              <tr key={u.id}>
                <td className="py-3 pr-4">
                  <p className="font-medium text-[var(--nexora-text)]">
                    {u.full_name || "Unnamed"}
                  </p>
                  <p className="text-xs text-[var(--nexora-muted)]">{u.email}</p>
                </td>
                <td className="py-3 pr-4">
                  <ToolSelect
                    aria-label={`Role for ${u.email}`}
                    value={u.role}
                    disabled={isPending}
                    onChange={(e) => {
                      setError(null);
                      const role = e.target.value as "user" | "admin";
                      startTransition(async () => {
                        const res = await adminUpdateUserAction({
                          targetUserId: u.id,
                          role,
                          plan: u.plan,
                        });
                        if (!res.ok) setError(res.error);
                      });
                    }}
                  >
                    <option value="user" className="bg-[var(--nexora-bg-secondary)]">user</option>
                    <option value="admin" className="bg-[var(--nexora-bg-secondary)]">admin</option>
                  </ToolSelect>
                </td>
                <td className="py-3 pr-4">
                  <ToolSelect
                    aria-label={`Plan for ${u.email}`}
                    value={u.plan}
                    disabled={isPending}
                    onChange={(e) => {
                      setError(null);
                      const plan = e.target.value as "free" | "plus" | "pro" | "business";
                      startTransition(async () => {
                        const res = await adminUpdateUserAction({
                          targetUserId: u.id,
                          role: u.role,
                          plan,
                        });
                        if (!res.ok) setError(res.error);
                      });
                    }}
                  >
                    <option value="free" className="bg-[var(--nexora-bg-secondary)]">free</option>
                    <option value="plus" className="bg-[var(--nexora-bg-secondary)]">plus</option>
                    <option value="pro" className="bg-[var(--nexora-bg-secondary)]">pro</option>
                    <option value="business" className="bg-[var(--nexora-bg-secondary)]">business</option>
                  </ToolSelect>
                </td>
                <td className="py-3 pr-4 font-mono text-xs text-[var(--nexora-cyan)]">
                  {u.ai_credits_used}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <PaginationControls
        currentPage={currentPage}
        totalPages={totalPages}
        totalCount={totalCount}
      />
    </GlassCard>
  );
}

export function AdminToolsManager({
  tools,
  totalCount,
  currentPage = 1,
  totalPages = 1,
}: { tools: ManagedToolRow[] } & PaginationProps) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [slug, setSlug] = useState("");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Math");
  const [shortDescription, setShortDescription] = useState("");
  const [formula, setFormula] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const reset = () => {
    setEditingId(null);
    setSlug("");
    setName("");
    setCategory("Math");
    setShortDescription("");
    setFormula("");
    setIsActive(true);
    setIsFeatured(false);
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const res = await adminUpsertToolAction(editingId, {
        slug,
        name,
        category,
        shortDescription,
        formula,
        isActive,
        isFeatured,
      });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      reset();
    });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <GlassCard variant="strong" className="lg:col-span-5">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-lg font-bold text-[var(--nexora-text)]">
            {editingId ? "Edit Tool Record" : "Add Tool Record"}
          </h1>
          {editingId && (
            <Button variant="ghost" size="sm" onClick={reset}>
              Cancel
            </Button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          <ToolField id="ad-tool-slug" label="Slug">
            <ToolInput
              id="ad-tool-slug"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="my-new-tool"
              required
            />
          </ToolField>
          <ToolField id="ad-tool-name" label="Name">
            <ToolInput
              id="ad-tool-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </ToolField>
          <ToolField id="ad-tool-cat" label="Category">
            <ToolSelect
              id="ad-tool-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {["Math", "Finance", "Productivity", "Technology", "Business"].map(
                (c) => (
                  <option key={c} value={c} className="bg-[var(--nexora-bg-secondary)]">
                    {c}
                  </option>
                )
              )}
            </ToolSelect>
          </ToolField>
          <ToolField id="ad-tool-desc" label="Short Description">
            <ToolTextarea
              id="ad-tool-desc"
              rows={2}
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              required
            />
          </ToolField>
          <ToolField id="ad-tool-formula" label="Formula">
            <ToolInput
              id="ad-tool-formula"
              value={formula}
              onChange={(e) => setFormula(e.target.value)}
            />
          </ToolField>
          <div className="flex gap-4 text-xs">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
              />
              Active
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
              />
              Featured
            </label>
          </div>
          {error && <ToolErrorBanner message={error} />}
          <Button type="submit" variant="primary" size="md" className="w-full" disabled={isPending}>
            {isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Plus className="h-4 w-4" aria-hidden="true" />
            )}
            {editingId ? "Update Tool" : "Add Tool"}
          </Button>
        </form>
      </GlassCard>

      <div className="space-y-3 lg:col-span-7">
        <h2 className="font-display text-lg font-bold text-[var(--nexora-text)]">
          Database Tools ({totalCount ?? tools.length})
        </h2>
        {tools.map((tool) => (
          <GlassCard key={tool.id} variant="default" padding="sm">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-sm font-semibold text-[var(--nexora-text)]">
                    {tool.name}
                  </span>
                  <Badge variant="default">{tool.category}</Badge>
                  <Badge variant={tool.is_active ? "cyan" : "default"}>
                    {tool.is_active ? "Active" : "Disabled"}
                  </Badge>
                </div>
                <p className="mt-1 truncate text-xs text-[var(--nexora-muted)]">
                  /{tool.slug} · {tool.short_description}
                </p>
              </div>
              <div className="flex shrink-0 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(tool.id);
                    setSlug(tool.slug);
                    setName(tool.name);
                    setCategory(tool.category);
                    setShortDescription(tool.short_description);
                    setFormula(tool.formula);
                    setIsActive(tool.is_active);
                    setIsFeatured(tool.is_featured);
                    setError(null);
                  }}
                  aria-label={`Edit ${tool.name}`}
                  className="glass-pill inline-flex h-8 w-8 items-center justify-center rounded-lg cursor-pointer"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => {
                    setError(null);
                    startTransition(async () => {
                      const res = await adminDeleteToolAction(tool.id);
                      if (!res.ok) setError(res.error);
                    });
                  }}
                  aria-label={`Delete ${tool.name}`}
                  className="glass-pill inline-flex h-8 w-8 items-center justify-center rounded-lg text-rose-400 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </GlassCard>
        ))}

        <PaginationControls
          currentPage={currentPage}
          totalPages={totalPages}
          totalCount={totalCount}
        />
      </div>
    </div>
  );
}

export function AdminArticlesManager({
  articles,
  totalCount,
  currentPage = 1,
  totalPages = 1,
}: { articles: ArticleRow[] } & PaginationProps) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [slug, setSlug] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Technology");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [readTime, setReadTime] = useState("5 min read");
  const [tagsRaw, setTagsRaw] = useState("");
  const [published, setPublished] = useState(true);
  const [featured, setFeatured] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const reset = () => {
    setEditingId(null);
    setSlug("");
    setTitle("");
    setCategory("Technology");
    setExcerpt("");
    setContent("");
    setReadTime("5 min read");
    setTagsRaw("");
    setPublished(true);
    setFeatured(false);
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const parsedTags = tagsRaw
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 10);

    startTransition(async () => {
      const res = await adminUpsertArticleAction(editingId, {
        slug,
        title,
        category,
        excerpt,
        content,
        readTime,
        published,
        featured,
        tags: parsedTags,
      });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      reset();
    });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <GlassCard variant="strong" className="lg:col-span-5">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-lg font-bold text-[var(--nexora-text)]">
            {editingId ? "Edit Article" : "New Article"}
          </h1>
          {editingId && (
            <Button variant="ghost" size="sm" onClick={reset}>
              Cancel
            </Button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          <ToolField id="art-slug" label="Slug">
            <ToolInput
              id="art-slug"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="article-url-slug"
              required
            />
          </ToolField>
          <ToolField id="art-title" label="Title">
            <ToolInput
              id="art-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </ToolField>
          <div className="grid gap-3 sm:grid-cols-2">
            <ToolField id="art-cat" label="Category">
              <ToolSelect
                id="art-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {[
                  "Artificial Intelligence",
                  "Technology",
                  "Business",
                  "Productivity",
                  "Innovation",
                  "Tutorials",
                  "Digital Skills",
                ].map((c) => (
                  <option key={c} value={c} className="bg-[var(--nexora-bg-secondary)]">
                    {c}
                  </option>
                ))}
              </ToolSelect>
            </ToolField>
            <ToolField id="art-read" label="Read Time">
              <ToolInput
                id="art-read"
                value={readTime}
                onChange={(e) => setReadTime(e.target.value)}
              />
            </ToolField>
          </div>
          <ToolField id="art-tags" label="Tags (comma separated)">
            <ToolInput
              id="art-tags"
              value={tagsRaw}
              onChange={(e) => setTagsRaw(e.target.value)}
              placeholder="AI Studio, Security, Next.js"
            />
          </ToolField>
          <ToolField id="art-excerpt" label="Excerpt">
            <ToolTextarea
              id="art-excerpt"
              rows={2}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              required
            />
          </ToolField>
          <ToolField id="art-content" label="Content">
            <ToolTextarea
              id="art-content"
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
          </ToolField>
          <div className="flex gap-4 text-xs">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
              />
              Published
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
              />
              Featured
            </label>
          </div>
          {error && <ToolErrorBanner message={error} />}
          <Button type="submit" variant="primary" size="md" className="w-full" disabled={isPending}>
            {editingId ? "Update Article" : "Save Article"}
          </Button>
        </form>
      </GlassCard>

      <div className="space-y-3 lg:col-span-7">
        <h2 className="font-display text-lg font-bold text-[var(--nexora-text)]">
          Knowledge Articles ({totalCount ?? articles.length})
        </h2>
        {articles.map((article) => (
          <GlassCard key={article.id} variant="default" padding="sm">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="default">{article.category}</Badge>
                  <Badge variant={article.published ? "cyan" : "beta"}>
                    {article.published ? "Published" : "Draft"}
                  </Badge>
                </div>
                <p className="mt-2 font-display text-sm font-semibold text-[var(--nexora-text)]">
                  {article.title}
                </p>
                <p className="mt-1 line-clamp-2 text-xs text-[var(--nexora-muted)]">
                  {article.excerpt}
                </p>
              </div>
              <div className="flex shrink-0 gap-1.5">
                <Button
                  variant="glass"
                  size="sm"
                  disabled={isPending}
                  onClick={() => {
                    setError(null);
                    startTransition(async () => {
                      const res = await adminToggleArticlePublishAction(
                        article.id,
                        !article.published
                      );
                      if (!res.ok) setError(res.error);
                    });
                  }}
                >
                  {article.published ? "Unpublish" : "Publish"}
                </Button>
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(article.id);
                    setSlug(article.slug);
                    setTitle(article.title);
                    setCategory(article.category);
                    setExcerpt(article.excerpt);
                    setContent(article.content);
                    setReadTime(article.read_time);
                    setTagsRaw(article.tags.join(", "));
                    setPublished(article.published);
                    setFeatured(article.featured);
                    setError(null);
                  }}
                  aria-label={`Edit ${article.title}`}
                  className="glass-pill inline-flex h-8 w-8 items-center justify-center rounded-lg cursor-pointer"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => {
                    setError(null);
                    startTransition(async () => {
                      const res = await adminDeleteArticleAction(article.id);
                      if (!res.ok) setError(res.error);
                    });
                  }}
                  aria-label={`Delete ${article.title}`}
                  className="glass-pill inline-flex h-8 w-8 items-center justify-center rounded-lg text-rose-400 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </GlassCard>
        ))}

        <PaginationControls
          currentPage={currentPage}
          totalPages={totalPages}
          totalCount={totalCount}
        />
      </div>
    </div>
  );
}

export function AdminFeedbackManager({
  feedback,
  totalCount,
  currentPage = 1,
  totalPages = 1,
}: { feedback: FeedbackRow[] } & PaginationProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  return (
    <GlassCard variant="strong" className="space-y-4">
      <h1 className="font-display text-xl font-bold text-[var(--nexora-text)]">
        Feedback & Contact Inbox ({totalCount ?? feedback.length})
      </h1>

      {error && <ToolErrorBanner message={error} />}

      {feedback.length === 0 ? (
        <p className="text-sm text-[var(--nexora-muted)]">
          No feedback submissions received yet.
        </p>
      ) : (
        <div className="space-y-3">
          {feedback.map((item) => (
            <div key={item.id} className="glass-pill rounded-2xl p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="cyan">{item.category}</Badge>
                    <Badge variant="default">{item.source}</Badge>
                    <span className="text-xs text-[var(--nexora-muted)]">
                      {item.name} ({item.email})
                    </span>
                  </div>
                  <p className="font-display text-base font-semibold text-[var(--nexora-text)]">
                    {item.subject}
                  </p>
                  <p className="text-sm text-[var(--nexora-muted)]">
                    {item.message}
                  </p>
                </div>

                <ToolSelect
                  aria-label={`Status for ${item.subject}`}
                  value={item.status}
                  disabled={isPending}
                  className="w-36"
                  onChange={(e) => {
                    setError(null);
                    const status = e.target.value as "new" | "reviewed" | "resolved";
                    startTransition(async () => {
                      const res = await adminUpdateFeedbackStatusAction({
                        feedbackId: item.id,
                        status,
                      });
                      if (!res.ok) setError(res.error);
                    });
                  }}
                >
                  <option value="new" className="bg-[var(--nexora-bg-secondary)]">new</option>
                  <option value="reviewed" className="bg-[var(--nexora-bg-secondary)]">reviewed</option>
                  <option value="resolved" className="bg-[var(--nexora-bg-secondary)]">resolved</option>
                </ToolSelect>
              </div>
            </div>
          ))}

          <PaginationControls
            currentPage={currentPage}
            totalPages={totalPages}
            totalCount={totalCount}
          />
        </div>
      )}
    </GlassCard>
  );
}

export function AdminSubscriptionsManager({
  subscriptions,
  users,
  totalCount,
  currentPage = 1,
  totalPages = 1,
}: {
  subscriptions: SubscriptionRow[];
  users: Array<Pick<ProfileRow, "id" | "email">>;
} & PaginationProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const userMap = new Map(users.map((u) => [u.id, u.email]));

  return (
    <GlassCard variant="strong" className="space-y-4">
      <h1 className="font-display text-xl font-bold text-[var(--nexora-text)]">
        Subscription Management ({totalCount ?? subscriptions.length})
      </h1>

      {error && <ToolErrorBanner message={error} />}

      {subscriptions.length === 0 ? (
        <p className="text-sm text-[var(--nexora-muted)]">
          No subscription records yet.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[var(--nexora-border)] text-xs text-[var(--nexora-muted)] uppercase">
              <tr>
                <th className="py-3 pr-4">Account</th>
                <th className="py-3 pr-4">Plan</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 pr-4">Payment Verified</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--nexora-border)]/50">
              {subscriptions.map((sub) => (
                <tr key={sub.id}>
                  <td className="py-3 pr-4 text-xs text-[var(--nexora-text)]">
                    {userMap.get(sub.user_id) ?? sub.user_id}
                  </td>
                  <td className="py-3 pr-4">
                    <ToolSelect
                      aria-label={`Plan for subscription ${sub.id}`}
                      value={sub.plan}
                      disabled={isPending}
                      onChange={(e) => {
                        setError(null);
                        const plan = e.target.value;
                        startTransition(async () => {
                          const res = await adminUpdateSubscriptionAction({
                            subscriptionId: sub.id,
                            plan,
                            status: sub.status,
                            billingCycle: sub.billing_cycle,
                            verifiedPayment: sub.verified_payment,
                          });
                          if (!res.ok) setError(res.error);
                        });
                      }}
                    >
                      <option value="free" className="bg-[var(--nexora-bg-secondary)]">free</option>
                      <option value="plus" className="bg-[var(--nexora-bg-secondary)]">plus</option>
                      <option value="pro" className="bg-[var(--nexora-bg-secondary)]">pro</option>
                      <option value="business" className="bg-[var(--nexora-bg-secondary)]">business</option>
                    </ToolSelect>
                  </td>
                  <td className="py-3 pr-4">
                    <ToolSelect
                      aria-label={`Status for subscription ${sub.id}`}
                      value={sub.status}
                      disabled={isPending}
                      onChange={(e) => {
                        setError(null);
                        const status = e.target.value;
                        startTransition(async () => {
                          const res = await adminUpdateSubscriptionAction({
                            subscriptionId: sub.id,
                            plan: sub.plan,
                            status,
                            billingCycle: sub.billing_cycle,
                            verifiedPayment: sub.verified_payment,
                          });
                          if (!res.ok) setError(res.error);
                        });
                      }}
                    >
                      <option value="active" className="bg-[var(--nexora-bg-secondary)]">active</option>
                      <option value="trialing" className="bg-[var(--nexora-bg-secondary)]">trialing</option>
                      <option value="past_due" className="bg-[var(--nexora-bg-secondary)]">past_due</option>
                      <option value="canceled" className="bg-[var(--nexora-bg-secondary)]">canceled</option>
                    </ToolSelect>
                  </td>
                  <td className="py-3 pr-4">
                    <Badge variant={sub.verified_payment ? "cyan" : "default"}>
                      {sub.verified_payment ? "Verified" : "Unpaid / Free"}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <PaginationControls
        currentPage={currentPage}
        totalPages={totalPages}
        totalCount={totalCount}
      />
    </GlassCard>
  );
}
