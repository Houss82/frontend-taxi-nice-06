import { getCategoryIdFromArticleCategory } from "@/lib/blogCategories";

const DESTINATIONS = [
  ["monaco", ["monaco", "monte-carlo", "monte carlo"]],
  ["cannes", ["cannes"]],
  ["antibes", ["antibes", "juan-les-pins"]],
  ["menton", ["menton"]],
  ["saint-tropez", ["saint-tropez", "saint tropez", "ramatuelle"]],
  ["sophia", ["sophia"]],
  ["eze", ["èze", "aéroport nice → èze", "aeroport-nice-eze"]],
  ["beaulieu", ["beaulieu"]],
  ["cap-ferrat", ["cap-ferrat", "cap ferrat"]],
  ["villefranche", ["villefranche"]],
  ["cap-d-ail", ["cap-d-ail", "cap d'ail"]],
  ["frejus", ["fréjus", "frejus"]],
  ["grasse", ["grasse"]],
  ["marseille", ["marseille", "marignane"]],
  ["yonne", ["yonne"]],
  ["cimiez", ["cimiez"]],
  ["vieux-nice", ["vieux-nice", "vieux nice"]],
  ["promenade", ["promenade des anglais"]],
  ["pasteur", ["pasteur"]],
  ["port-lympia", ["port lympia", "lympia"]],
];

const EXCLUSIVE_DESTINATIONS = new Set([
  "monaco",
  "cannes",
  "antibes",
  "menton",
  "saint-tropez",
  "sophia",
  "eze",
  "beaulieu",
  "cap-ferrat",
  "villefranche",
  "cap-d-ail",
  "frejus",
  "grasse",
  "marseille",
  "yonne",
]);

function normalize(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[’`]/g, "'");
}

function textOf(post) {
  return normalize(`${post.slug || ""} ${post.title || ""}`);
}

function fullTextOf(post) {
  return normalize(
    `${post.slug || ""} ${post.title || ""} ${post.excerpt || ""} ${
      post.category || ""
    }`
  );
}

function tags(text, catalog) {
  return catalog
    .filter(([, needles]) => needles.some((needle) => text.includes(needle)))
    .map(([id]) => id);
}

function profile(post) {
  const text = textOf(post);
  const fullText = fullTextOf(post);
  const destinations = tags(text, DESTINATIONS);
  const slug = post.slug || "";
  return {
    slug,
    category: post.category || "",
    categoryId: getCategoryIdFromArticleCategory(post.category),
    destinations,
    exclusive: destinations.filter((id) => EXCLUSIVE_DESTINATIONS.has(id)),
    airport: post.category === "Transferts Aéroport" || slug.includes("aeroport"),
    gare: slug.includes("gare") || text.includes("gare"),
    hotel: slug.includes("hotel") || /hôtel|hotel/.test(text),
    medical:
      post.category === "Santé" ||
      /vsl|conventionn|cpam|médical|medical|hôpital|hopital/.test(fullText),
    quartier: post.category === "Taxi",
    event:
      post.category === "Actualités" ||
      /ironman|marathon|yacht|tour de france|régate|regate|citron/.test(text),
    tourisme:
      ["Tourisme", "Voyage & Tourisme", "Voyage et Tourisme"].includes(
        post.category
      ) ||
      /musée|musee|plage|marché|marche|restaurant|excursion|village|lieux|visiter|photo|incontournable/.test(
        text
      ),
    restaurant: /restaurant/.test(text),
    reservation:
      slug.includes("reserver") ||
      slug.includes("guide-transfert") ||
      slug.includes("choisir-chauffeur"),
    nuit: slug.includes("nuit") || /\bnuit\b|nocturne/.test(text),
    affaires: slug.includes("affaires") || /\baffaires\b/.test(text),
    guide: ["Guide Pratique", "Guides pratiques & Lifestyle"].includes(
      post.category
    ),
    partner: post.category === "Partenaires" || slug.includes("partenaire"),
    offbeat: destinations.includes("yonne") || destinations.includes("marseille"),
  };
}

function overlap(a, b) {
  return a.filter((item) => b.includes(item));
}

export function scoreRelatedPost(current, candidate) {
  if (!current || !candidate || current.slug === candidate.slug) return 0;

  const a = profile(current);
  const b = profile(candidate);

  if (a.exclusive.length && b.exclusive.length && overlap(a.exclusive, b.exclusive).length === 0) {
    return 0;
  }

  if (b.offbeat && !a.offbeat) return 0;
  if (b.partner && !a.partner && overlap(a.exclusive, b.exclusive).length === 0) {
    return 0;
  }

  let score = 0;
  if (overlap(a.exclusive, b.exclusive).length) score += 12;
  if (
    overlap(
      a.destinations.filter((id) => !EXCLUSIVE_DESTINATIONS.has(id)),
      b.destinations.filter((id) => !EXCLUSIVE_DESTINATIONS.has(id))
    ).length
  ) {
    score += 7;
  }

  if (a.category && a.category === b.category) score += 6;
  else if (a.categoryId && a.categoryId === b.categoryId) score += 3;

  if (a.airport && b.airport) score += 6;
  if (a.gare && b.gare) score += 8;
  if (a.hotel && b.hotel) score += 10;
  if (
    a.hotel &&
    (b.gare ||
      b.airport ||
      b.destinations.includes("promenade") ||
      b.destinations.includes("port-lympia") ||
      b.destinations.includes("vieux-nice"))
  ) {
    score += 8;
  }
  if (
    b.hotel &&
    (a.gare ||
      a.airport ||
      a.destinations.includes("promenade") ||
      a.destinations.includes("port-lympia") ||
      a.destinations.includes("vieux-nice"))
  ) {
    score += 8;
  }
  if (a.hotel && b.event && !b.hotel) score -= 6;
  if (a.medical && b.medical) score += 8;
  if (a.quartier && b.quartier) score += 5;
  if (a.event && b.event) score += 6;
  if (a.tourisme && b.tourisme) score += 5;
  if (a.restaurant && (b.restaurant || b.nuit || b.destinations.includes("vieux-nice"))) {
    score += 6;
  }
  if (a.reservation && b.reservation) score += 8;
  if (a.nuit && (b.nuit || b.restaurant)) score += 7;
  if (a.affaires && b.affaires) score += 7;
  if (a.guide && b.guide) score += 2;
  if (a.quartier && b.airport) score += 3;
  if (b.quartier && a.airport) score += 3;
  if ((a.gare && b.airport) || (b.gare && a.airport)) score += 4;

  return Math.max(score, 0);
}

function rankedCandidates(currentPost, allPosts) {
  return allPosts
    .filter((post) => post.slug !== currentPost.slug)
    .map((post) => ({ post, score: scoreRelatedPost(currentPost, post) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return String(b.post.date).localeCompare(String(a.post.date));
    });
}

export function getRelatedPosts(currentPost, allPosts, limit = 3) {
  if (!currentPost || !Array.isArray(allPosts)) return [];

  const ranked = rankedCandidates(currentPost, allPosts);
  const selected = [];

  const take = (predicate, minScore) => {
    for (const item of ranked) {
      if (selected.length >= limit) return;
      if (item.score < minScore) continue;
      if (!predicate(item.post)) continue;
      if (selected.some((post) => post.slug === item.post.slug)) continue;
      selected.push(item.post);
    }
  };

  const currentProfile = profile(currentPost);

  if (currentProfile.airport) {
    take((post) => profile(post).airport, 10);
    take((post) => profile(post).airport, 6);
    take(
      (post) =>
        overlap(profile(post).exclusive, currentProfile.exclusive).length > 0,
      8
    );
  } else if (currentProfile.hotel) {
    take(
      (post) => {
        const candidate = profile(post);
        return (
          !candidate.event &&
          (candidate.hotel ||
            candidate.gare ||
            candidate.airport ||
            candidate.destinations.includes("promenade") ||
            candidate.destinations.includes("port-lympia"))
        );
      },
      8
    );
    take((post) => post.category === currentPost.category && !profile(post).event, 9);
  } else if (currentProfile.reservation) {
    take((post) => profile(post).reservation, 8);
    take((post) => profile(post).gare || profile(post).airport, 8);
    take((post) => post.category === currentPost.category, 9);
  } else if (currentProfile.nuit) {
    take((post) => profile(post).nuit || profile(post).restaurant, 7);
    take((post) => post.category === currentPost.category, 9);
  } else if (currentProfile.affaires) {
    take((post) => profile(post).affaires || profile(post).airport || profile(post).gare, 8);
    take((post) => post.category === currentPost.category, 9);
  } else {
    take(() => true, 10);
    take((post) => post.category === currentPost.category, 9);
  }

  if (selected.length < 2) {
    take((post) => post.category === currentPost.category, 8);
    take(
      (post) =>
        getCategoryIdFromArticleCategory(post.category) ===
        getCategoryIdFromArticleCategory(currentPost.category),
      8
    );
  }

  return selected;
}
