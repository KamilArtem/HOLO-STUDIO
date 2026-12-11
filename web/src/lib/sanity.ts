import { createClient } from '@sanity/client';

export interface InsightPost {
  slug: string;
  title: string;
  category: 'speed' | 'seo' | 'ai' | 'conversion';
  excerpt: string;
  readTime: string;
  publishedAt: string;
  paragraphs: string[];
}

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = import.meta.env.PUBLIC_SANITY_DATASET || 'production';

export const sanityClient = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion: '2025-01-01',
      useCdn: true,
    })
  : null;

const fallbackPosts: InsightPost[] = [
  {
    slug: 'why-expensive-clinic-websites-lose-patients',
    title: 'Why Expensive Clinic Websites Still Lose Patients',
    category: 'speed',
    excerpt:
      'Most clinics spend tens of thousands on visual polish while their mobile pages stall on 4G and push patients back to Google.',
    readTime: '4 min read',
    publishedAt: '2026-12-01',
    paragraphs: [
      'A private clinic website has one job: turn a worried or motivated patient into a booked consultation.',
      'When a site relies on heavy themes and dozens of tracking scripts, mobile load times stretch past four seconds. On a normal 4G connection, most prospective patients leave before the booking button even appears.',
      'Speed is not a technical vanity metric. It is the difference between a patient booking with your practice or tapping the next clinic in the search results.',
    ],
  },
  {
    slug: 'when-google-restricts-medical-ads',
    title: 'When Google Restricts Your Medical Ads',
    category: 'seo',
    excerpt:
      'Paid campaigns face strict limits on many private treatments. Organic search and Google Maps become your most reliable patient channel.',
    readTime: '5 min read',
    publishedAt: '2026-12-04',
    paragraphs: [
      'Private clinics often discover too late that Google and Meta restrict or disapprove ads for their highest margin procedures.',
      'Relying solely on paid traffic leaves your appointment book exposed to policy shifts and rising click costs. Strong local search rankings and verified Google Maps profiles compound every month without paying for every single click.',
      'When each high value treatment has its own fast, well structured page, organic search becomes a predictable source of self funded patients.',
    ],
  },
  {
    slug: 'how-chatgpt-recommends-private-clinics',
    title: 'How ChatGPT Chooses Which Clinic to Cite',
    category: 'ai',
    excerpt:
      'AI search tools pull from structured practice data, clear treatment answers, and trusted local signals rather than ad spend.',
    readTime: '4 min read',
    publishedAt: '2026-12-08',
    paragraphs: [
      'More patients now ask ChatGPT, Perplexity, and Google AI Overviews to recommend a specialist before they ever click a traditional link.',
      'AI models do not guess. They look for clear, unambiguous practice details, doctor credentials, and direct answers to common patient questions.',
      'Structuring your website around real patient questions and verified clinic data ensures your doctors are visible wherever patients search.',
    ],
  },
  {
    slug: 'one-page-per-treatment-built-to-convert',
    title: 'One Page Per Treatment, Built to Convert',
    category: 'conversion',
    excerpt:
      'Burying high value procedures inside a single generic menu hides you from patients searching for specific treatments in your city.',
    readTime: '3 min read',
    publishedAt: '2026-12-10',
    paragraphs: [
      'Patients rarely search for a generic clinic name when they are ready to book. They search for a specific procedure in their city.',
      'Grouping ten treatments onto one summary page makes it difficult for search engines to rank you and harder for patients to find the exact answers they need.',
      'Dedicated treatment pages paired with a clear, one tap mobile consultation flow remove friction and raise enquiry rates.',
    ],
  },
];

export async function getInsightPosts(): Promise<InsightPost[]> {
  if (!sanityClient) {
    return fallbackPosts;
  }

  try {
    const query = `*[_type == "post"] | order(publishedAt desc) {
      "slug": slug.current,
      title,
      category,
      excerpt,
      readTime,
      publishedAt,
      "paragraphs": body[].children[].text
    }`;
    const posts = await sanityClient.fetch<InsightPost[]>(query);
    if (Array.isArray(posts) && posts.length > 0) {
      return posts.map((p) => ({
        ...p,
        paragraphs: Array.isArray(p.paragraphs) && p.paragraphs.length > 0 ? p.paragraphs : [p.excerpt],
      }));
    }
  } catch {
    // Fall back to built-in insights if Sanity is not yet configured
  }

  return fallbackPosts;
}
