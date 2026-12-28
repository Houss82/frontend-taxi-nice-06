import fs from "fs";
import matter from "gray-matter";
import path from "path";
import rehypeRaw from "rehype-raw";
import rehypeStringify from "rehype-stringify";
import { remark } from "remark";
import remarkRehype from "remark-rehype";
import { GOOGLE_REVIEWS } from "@/config/reviews";

const postsDirectory = path.join(process.cwd(), "content/blog");

/** Remplace les jetons d’avis par la constante centralisée GOOGLE_REVIEWS. */
function applyGoogleReviewsTokens(value) {
  if (!value) return value;
  return String(value)
    .replaceAll("{{GOOGLE_REVIEWS.rating}}", String(GOOGLE_REVIEWS.rating))
    .replaceAll("{{GOOGLE_REVIEWS.count}}", String(GOOGLE_REVIEWS.count))
    .replaceAll("{{GOOGLE_REVIEWS.label}}", GOOGLE_REVIEWS.label);
}

/** Brouillon si `published: false` dans le frontmatter ; absent = publié. */
export function isPostPublished(data) {
  return data?.published !== false;
}

/** Frontmatter YAML : `keywords` peut être une liste ou une chaîne « a, b, c ». */
export function normalizeKeywords(keywords) {
  if (keywords == null) return [];
  if (Array.isArray(keywords)) {
    return keywords.map(String).map((k) => k.trim()).filter(Boolean);
  }
  if (typeof keywords === "string") {
    return keywords
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean);
  }
  return [];
}

// Récupérer tous les articles publiés
export function getAllPosts() {
  // Vérifier si le dossier existe
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith(".md") && !fileName.startsWith("_"))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, "");
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(fileContents);

      return {
        slug,
        title: data.title || "Sans titre",
        date: data.date || new Date().toISOString(),
        excerpt: applyGoogleReviewsTokens(
          data.excerpt || content.substring(0, 150) + "..."
        ),
        image: data.image || "/bg-image.png",
        category: data.category || "Actualités",
        author: data.author || "Taxi Nice Côte d'Azur",
        ...data,
        // Champ optionnel : dernière modification significative (sitemap lastmod)
        updatedAt: data.updatedAt || null,
        keywords: normalizeKeywords(data.keywords),
        excerpt: applyGoogleReviewsTokens(
          data.excerpt || content.substring(0, 150) + "..."
        ),
      };
    })
    .filter((post) => isPostPublished(post));

  // Trier par date (plus récent en premier)
  return allPostsData.sort((a, b) => {
    if (a.date < b.date) {
      return 1;
    } else {
      return -1;
    }
  });
}

// Le Markdown placé dans un bloc HTML brut (<details>, <div>, <table>) n'est
// pas interprété par remark : on convertit ici les liens et le gras restés en texte.
const RAW_LINK_RE = /(\*\*)?\[([^\]\n]+)\]\(((?:\/|https?:\/\/)[^\s)]+)\)(\*\*)?/g;
const RAW_BOLD_RE = /\*\*([^*\n]+?)\*\*/g;
const SKIPPED_TAGS = new Set(["a", "code", "pre", "script", "style"]);

function splitRawLinks(value) {
  const nodes = [];
  let last = 0;
  for (const match of value.matchAll(RAW_LINK_RE)) {
    const [full, open, label, href, close] = match;
    const bold = Boolean(open && close);
    const start = match.index + (open && !bold ? open.length : 0);
    const end = match.index + full.length - (close && !bold ? close.length : 0);
    if (start > last) nodes.push({ type: "text", value: value.slice(last, start) });
    const link = {
      type: "element",
      tagName: "a",
      properties: { href },
      children: [{ type: "text", value: label }],
    };
    nodes.push(
      bold
        ? { type: "element", tagName: "strong", properties: {}, children: [link] }
        : link
    );
    last = end;
  }
  if (!nodes.length) return null;
  if (last < value.length) nodes.push({ type: "text", value: value.slice(last) });
  return nodes;
}

function splitRawBold(value) {
  const nodes = [];
  let last = 0;
  for (const match of value.matchAll(RAW_BOLD_RE)) {
    const [full, label] = match;
    if (match.index > last) {
      nodes.push({ type: "text", value: value.slice(last, match.index) });
    }
    nodes.push({
      type: "element",
      tagName: "strong",
      properties: {},
      children: [{ type: "text", value: label }],
    });
    last = match.index + full.length;
  }
  if (!nodes.length) return null;
  if (last < value.length) nodes.push({ type: "text", value: value.slice(last) });
  return nodes;
}

function splitRawMarkdown(value) {
  const withLinks = splitRawLinks(value);
  const source = withLinks || [{ type: "text", value }];
  let changed = Boolean(withLinks);
  const nodes = source.flatMap((node) => {
    if (node.type !== "text") return [node];
    const bold = splitRawBold(node.value);
    if (!bold) return [node];
    changed = true;
    return bold;
  });
  return changed ? nodes : null;
}

function rehypeRawHtmlLinks() {
  const walk = (node) => {
    if (!node.children || SKIPPED_TAGS.has(node.tagName)) return;
    node.children = node.children.flatMap((child) => {
      if (child.type === "text") return splitRawMarkdown(child.value) || [child];
      walk(child);
      return [child];
    });
  };
  return (tree) => walk(tree);
}

// Récupérer un article par son slug
export async function getPostBySlug(slug) {
  const fullPath = path.join(postsDirectory, `${slug}.md`);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  if (!isPostPublished(data)) {
    return null;
  }

  const resolvedContent = applyGoogleReviewsTokens(content);

  // Convertir le markdown en HTML avec support du HTML brut
  const processedContent = await remark()
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeRawHtmlLinks)
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(resolvedContent);
  const contentHtml = processedContent.toString();

  return {
    slug,
    contentHtml,
    title: data.title || "Sans titre",
    date: data.date || new Date().toISOString(),
    excerpt: applyGoogleReviewsTokens(
      data.excerpt || content.substring(0, 150) + "..."
    ),
    image: data.image || "/bg-image.png",
    category: data.category || "Actualités",
    author: data.author || "Taxi Nice Côte d'Azur",
    ...data,
    updatedAt: data.updatedAt || null,
    keywords: normalizeKeywords(data.keywords),
    excerpt: applyGoogleReviewsTokens(
      data.excerpt || content.substring(0, 150) + "..."
    ),
  };
}

// Récupérer tous les slugs publiés (génération statique, sitemap)
export function getAllPostSlugs() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

// Récupérer les articles par catégorie
export function getPostsByCategory(category) {
  const allPosts = getAllPosts();
  return allPosts.filter((post) => post.category === category);
}

// Récupérer toutes les catégories
export function getAllCategories() {
  const allPosts = getAllPosts();
  const categories = allPosts.map((post) => post.category);
  return [...new Set(categories)];
}
