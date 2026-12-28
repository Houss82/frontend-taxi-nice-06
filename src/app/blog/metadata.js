import { getAllPosts } from "@/lib/blog";
import {
  getBlogListingCanonical,
  resolveBlogListing,
} from "@/lib/blogListing";

const BLOG_TITLE = "Blog Taxi Nice | Conseils & Actualités Transport";
const BLOG_DESCRIPTION =
  "Découvrez nos conseils pour vos transports à Nice et Côte d'Azur. Guides pratiques, actualités et informations sur nos services de taxi premium. Articles sur transferts aéroport, VSL et excursions.";

const blogKeywords = [
  "blog taxi nice",
  "conseils transport nice",
  "guide chauffeur privé",
  "actualités taxi",
  "transport côte d'azur",
  "vtc nice",
  "taxi aéroport nice",
  "blog transport nice",
  "conseils taxi",
];

function buildListingMetadata({ title, canonical, index }) {
  return {
    title,
    description: BLOG_DESCRIPTION,
    keywords: blogKeywords,
    openGraph: {
      title: title.replace(/ - Page \d+$/, ""),
      description:
        "Découvrez nos conseils pour vos transports à Nice et Côte d'Azur. Guides pratiques, actualités et informations sur nos services de taxi premium.",
      url: canonical,
      type: "website",
      siteName: "Taxi Nice 06",
      images: [
        {
          url: "https://taxi-nice-06.com/bg-image.png",
          width: 1200,
          height: 630,
          alt: "Blog Taxi Nice 06",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: title.replace(/ - Page \d+$/, ""),
      description:
        "Découvrez nos conseils pour vos transports à Nice et Côte d'Azur. Guides pratiques et actualités.",
      images: ["https://taxi-nice-06.com/bg-image.png"],
    },
    alternates: {
      canonical,
      languages: {
        "fr-FR": canonical,
      },
    },
    robots: {
      index,
      follow: true,
      googleBot: {
        index,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export async function generateBlogListingMetadata(searchParams) {
  const resolvedSearchParams = await searchParams;
  const listing = resolveBlogListing(resolvedSearchParams, getAllPosts());

  if (!listing.ok) {
    return buildListingMetadata({
      title: "Page blog introuvable",
      canonical: "https://taxi-nice-06.com/blog",
      index: false,
    });
  }

  const canonical = getBlogListingCanonical(listing);
  let title = BLOG_TITLE;

  if (listing.isCategoryFilter && listing.selectedCategory) {
    title = `${BLOG_TITLE} | ${listing.selectedCategory.label}`;
  }

  if (listing.currentPage > 1) {
    title = `${title} - Page ${listing.currentPage}`;
  }

  return buildListingMetadata({
    title,
    canonical,
    index: !listing.isCategoryFilter,
  });
}

export const metadata = buildListingMetadata({
  title: BLOG_TITLE,
  canonical: "https://taxi-nice-06.com/blog",
  index: true,
});
