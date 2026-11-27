import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ToolRenderer } from "@/features/tools/components/tool-renderer";
import { ToolShell } from "@/features/tools/components/tool-ui";
import {
  getAllTools,
  getRelatedTools,
  getToolBySlug,
} from "@/features/tools/data/catalog";
import { buildPageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return getAllTools().map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata(
  props: PageProps<"/tools/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return { title: "Tool Not Found" };
  }

  return buildPageMetadata({
    title: tool.name,
    description: tool.description,
    path: `/tools/${tool.slug}`,
  });
}

export default async function ToolDetailPage(
  props: PageProps<"/tools/[slug]">
) {
  const { slug } = await props.params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  const relatedTools = getRelatedTools(slug, 3);

  return (
    <ToolShell tool={tool} relatedTools={relatedTools}>
      <ToolRenderer slug={tool.slug} />
    </ToolShell>
  );
}
