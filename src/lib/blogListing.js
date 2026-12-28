import { getCategoryById, getCategoryIdFromArticleCategory } from "@/lib/blogCategories";

export const POSTS_PER_PAGE = 9;
export const BLOG_BASE_URL = "https://taxi-nice-06.com";

export function getPageHref(page, categoryId) {
  const params = new URLSearchParams();

  if (categoryId) {
    params.set("category", categoryId);
  }

  if (page > 1) {
    params.set("page", String(page));
  }

  const query = params.toString();
  return query ? `/blog?${query}` : "/blog";
}

function parsePageParam(rawPage) {
  if (rawPage == null || rawPage === "") {
    return { page: 1, explicit: false, valid: true };
  }

  if (!/^[1-9]\d*$/.test(String(rawPage))) {
    return { page: null, explicit: true, valid: false };
  }

  return { page: Number.parseInt(String(rawPage), 10), explicit: true, valid: true };
}

export function resolveBlogListing(searchParams, allPosts) {
  const selectedCategoryId = searchParams?.category || null;
  const selectedCategory = selectedCategoryId
    ? getCategoryById(selectedCategoryId)
    : null;
  const pageParam = parsePageParam(searchParams?.page);

  if (selectedCategoryId && !selectedCategory) {
    return { ok: false, reason: "unknown-category" };
  }

  if (!pageParam.valid) {
    return { ok: false, reason: "invalid-page" };
  }

  let filteredPosts = allPosts;
  if (selectedCategory) {
    filteredPosts = allPosts.filter((post) => {
      const postCategoryId = getCategoryIdFromArticleCategory(post.category);
      return postCategoryId === selectedCategoryId;
    });
  }

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const currentPage = pageParam.page;

  if (currentPage > totalPages) {
    return { ok: false, reason: "page-out-of-range" };
  }

  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const displayedPosts = filteredPosts.slice(
    startIndex,
    startIndex + POSTS_PER_PAGE
  );

  return {
    ok: true,
    selectedCategoryId,
    selectedCategory,
    filteredPosts,
    displayedPosts,
    totalPages,
    currentPage,
    hasPagination: filteredPosts.length > POSTS_PER_PAGE,
    isCategoryFilter: Boolean(selectedCategory),
    isPaginated: currentPage > 1,
  };
}

export function getBlogListingCanonical(listing) {
  if (!listing?.ok) {
    return `${BLOG_BASE_URL}/blog`;
  }

  // Filtres catégorie : pages de listing dupliquées, canonical vers /blog.
  if (listing.isCategoryFilter) {
    return `${BLOG_BASE_URL}/blog`;
  }

  if (listing.currentPage > 1) {
    return `${BLOG_BASE_URL}/blog?page=${listing.currentPage}`;
  }

  return `${BLOG_BASE_URL}/blog`;
}
