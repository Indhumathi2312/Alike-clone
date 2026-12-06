export interface HeroSlideItem {
  src: string;
  alt: string;
}

export interface MagazineCard {
  src: string;
  alt: string;
  label: string;
  description: string;
}

export interface FeaturePlaylistItem {
  title: string;
  body: string;
  poster?: string;
  mockup?: "templates" | "profiles";
  alt: string;
}

export interface MarqueeProduct {
  category: string;
  title: string;
  price: string;
  src: string;
}

export interface GrowCard {
  title: string;
  body: string;
  src: string;
}

export interface FaqItem {
  question: string;
  body: string;
}

export const HERO_SLIDES: HeroSlideItem[] = [
  { src: "/images/landing.png", alt: "" },
  { src: "/images/landing-2.jpg", alt: "" },
  { src: "/images/landing-3.jpg", alt: "" },
  { src: "/images/landing-4.jpg", alt: "" },
];

export const PLACEHOLDER_NAMES = [
  "alex",
  "maya",
  "jordan",
  "sam",
  "riley",
  "noah",
  "kai",
  "luna",
  "eden",
  "aria",
] as const;

export const MAGAZINE_CARDS: MagazineCard[] = [
  {
    src: "/images/blog.jpg",
    alt: "A blog page",
    label: "Blog",
    description: "Write about your journey and share your knowledge.",
  },
  {
    src: "/images/portfolio.jpg",
    alt: "Portfolio showcasing work",
    label: "Portfolio",
    description: "Show the work that earns the next project.",
  },
  {
    src: "/images/link-in-bio.jpg",
    alt: "A link-in-bio page",
    label: "Link in bio",
    description: "One page for every place you send people.",
  },
  {
    src: "/images/storefront.jpg",
    alt: "A storefront with products",
    label: "Storefront",
    description: "Store for downloads, courses, and more.",
  },
  {
    src: "/images/digital-products.jpg",
    alt: "A product page with checkout",
    label: "Digital products",
    description: "Keep every sale. alike takes 0%.",
  },
];

export const PAGE_FEATURES: FeaturePlaylistItem[] = [
  {
    title: "Claim your free domain",
    body: "Get your own unique Alike domain and publish your site in just a minutes.",
    poster: "/images/video-1.png",
    alt: "Phone showing Sophia’s photographer page at sophia-home",
  },
  {
    title: "Start with a template",
    body: "Start with a template and customize it to fit your style.",
    mockup: "templates",
    alt: "Template previews for Dora, BoldBowl, and Daniel",
  },
  {
    title: "Build with no code",
    body: "Drag, drop, and create your site without writing a line of code.",
    poster: "/images/page-video-3.jpg",
    alt: "Social links for Instagram, Twitch, Patreon, and Medium",
  },
  {
    title: "Publish and share to your audiences",
    body: "Go live in minutes and share your site with your audience anywhere.",
    mockup: "profiles",
    alt: "Profile cards for Theodore, Melissa Becraft, and Athena",
  },
];

export const STORE_FEATURES: FeaturePlaylistItem[] = [
  {
    title: "Create your product — SEO-friendly",
    body: "Turn what you know or create into a digital product and start selling in minutes.",
    poster: "/images/video-1_1.png",
    alt: "Product details for Futuristic Humanoid in Theodore Store",
  },
  {
    title: "Share and sell on Social",
    body: "Share your product on social media and turn your audience into customers.",
    poster: "/images/store-video-2.jpg",
    alt: "A yoga course shared from Sophia's store and an Instagram story",
  },
  {
    title: "Get paid",
    body: "Let customers check out securely with built-in payments and get paid directly.",
    poster: "/images/store-video-3.jpg",
    alt: "Pay what you want checkout and a new order receipt",
  },
];

export const MARQUEE_PRODUCTS: MarqueeProduct[] = [
  {
    category: "Wellness",
    title: "Gym program",
    price: "$99",
    src: "/images/gym-program.png",
  },
  {
    category: "Preset",
    title: "Lightroom presets",
    price: "$39+",
    src: "/images/lightroom-presets.png",
  },
  {
    category: "Template",
    title: "Habit Tracker",
    price: "$25+",
    src: "/images/habit-tracker.png",
  },
  {
    category: "Digital assets",
    title: "New Fonts",
    price: "Free",
    src: "/images/new-fonts.png",
  },
  {
    category: "eBook",
    title: "Kid eBooks",
    price: "$105",
    src: "/images/kid-ebooks.png",
  },
  {
    category: "Code",
    title: "Swift Shader",
    price: "$499",
    src: "/images/swift-shader.png",
  },
  {
    category: "Illustration",
    title: "Procreate Brush",
    price: "$21",
    src: "/images/procreate-brush.png",
  },
  {
    category: "Recipes",
    title: "Recipes for dog lover",
    price: "$0+",
    src: "/images/recipes-for-dog-lover.png",
  },
  {
    category: "Music",
    title: "Movie Sound Pack",
    price: "$105",
    src: "/images/movie-sound-pack.png",
  },
  {
    category: "Experience",
    title: "Nomad Travel guide",
    price: "Free",
    src: "/images/nomad-travel-guide.png",
  },
];

export const GROW_CARDS: GrowCard[] = [
  {
    title: "Site analytics",
    body: "See how people discover and interact with your site. Track visits, clicks and content performance to understand what gets attention.",
    src: "/images/site-analytics.png",
  },
  {
    title: "Own your audience",
    body: "See which audiences are interested in your content and which pages turn visitors into customers.",
    src: "/images/audience-analytics.png",
  },
  {
    title: "Sales overview",
    body: "Know how much you've earned and how your creator business is performing without jumping between tools.",
    src: "/images/sales-overview.png",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is Alike?",
    body: "Alike is an all-in-one website builder and digital product selling platform for creators. Creator focus on contents, alike take care the rest.",
  },
  {
    question: "Is Alike free to use?",
    body: "Yes!\n\nAlike offers a free plan that lets you create and publish your own mini-site. You can get your site for free and upgrade to a paid plan when you need more advanced features.",
  },
  {
    question: "What can I create with Alike?",
    body: "You can create a link-in-bio page, personal website, portfolio, blog, or online storefront. Whether you're a creator, designer, freelancer, or entrepreneur, Alike helps you build your online presence without coding.",
  },
  {
    question: "Can I use Alike as my link-in-bio?",
    body: "Absolutely! Create a personalized link-in-bio page to share your social profiles, content, portfolio, and digital products—all through one link on Instagram, TikTok, YouTube, and other platforms.",
  },
  {
    question: "Can I sell digital products on Alike?",
    body: "Yes! Alike makes it easy to create, publish, and sell digital products online. Build your product page, set your price, connect your Stripe account, and start accepting payments—all without setting up a separate online store.",
  },
  {
    question: "Does Alike charge transaction fees?",
    body: "Alike takes 0% commission on your digital product sales, so you keep more of what you earn. Standard payment processing fees from Stripe still apply.",
  },
];
