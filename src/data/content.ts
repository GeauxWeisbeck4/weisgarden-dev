// Sample blog posts data
export const blogPosts = [
  {
    slug: 'building-digital-garden-with-astro',
    title: 'Building a Digital Garden with Astro',
    date: '2024-11-15',
    excerpt: 'Digital gardens are a fascinating way to cultivate ideas online. Unlike blogs with their reverse-chronological feeds, gardens let thoughts grow, interlink, and evolve over time.',
    tags: ['astro', 'web-dev', 'writing'],
    categories: ['Web Development'],
    readTime: '8 min',
  },
  {
    slug: 'rust-for-javascript-developers',
    title: 'Rust for JavaScript Developers: A Practical Introduction',
    date: '2024-11-08',
    excerpt: 'Coming from JavaScript, Rust can feel intimidating. But many concepts overlap — closures, iterators, pattern matching — and the ownership model becomes intuitive with practice.',
    tags: ['rust', 'javascript', 'programming'],
    categories: ['Programming'],
    readTime: '12 min',
  },
  {
    slug: 'indie-hacker-lessons-year-one',
    title: 'Lessons From My First Year as an Indie Hacker',
    date: '2024-10-30',
    excerpt: 'Twelve months of building in public, shipping products, and learning that distribution matters just as much — if not more — than the product itself.',
    tags: ['indie-hacking', 'entrepreneurship', 'lessons'],
    categories: ['Entrepreneurship'],
    readTime: '10 min',
  },
  {
    slug: 'tailwindcss-design-system',
    title: 'Building a Design System with TailwindCSS',
    date: '2024-10-20',
    excerpt: 'Tailwind\'s utility-first approach shines when you need consistency across a large project. Here\'s how to structure a component library that scales.',
    tags: ['tailwindcss', 'design', 'css'],
    categories: ['Web Development'],
    readTime: '7 min',
  },
  {
    slug: 'go-microservices-patterns',
    title: 'Microservice Patterns in Go',
    date: '2024-10-10',
    excerpt: 'Go\'s simplicity and performance make it ideal for microservices. This post covers service communication, error handling, and observability patterns I\'ve found effective.',
    tags: ['go', 'microservices', 'backend'],
    categories: ['Programming'],
    readTime: '15 min',
  },
  {
    slug: 'typescript-advanced-types',
    title: 'Advanced TypeScript: Types You\'re Probably Underusing',
    date: '2024-09-28',
    excerpt: 'Beyond basic interfaces and generics lies a world of conditional types, mapped types, and template literal types that can make your code dramatically safer.',
    tags: ['typescript', 'javascript', 'types'],
    categories: ['Programming'],
    readTime: '11 min',
  },
  {
    slug: 'netlify-edge-functions-intro',
    title: 'Getting Started with Netlify Edge Functions',
    date: '2024-09-15',
    excerpt: 'Edge functions run your code at CDN nodes worldwide, delivering personalized content with minimal latency. Let\'s explore what\'s possible.',
    tags: ['netlify', 'edge', 'serverless'],
    categories: ['Web Development'],
    readTime: '6 min',
  },
  {
    slug: 'product-market-fit-signals',
    title: 'Reading the Signals: Finding Product-Market Fit',
    date: '2024-09-02',
    excerpt: 'PMF isn\'t binary — it\'s a spectrum. Understanding the early signals, from retention curves to organic referrals, helps you know when to scale and when to pivot.',
    tags: ['product', 'entrepreneurship', 'startups'],
    categories: ['Entrepreneurship'],
    readTime: '9 min',
  },
];

// Journal entries
export const journalEntries = [
  {
    slug: 'november-reflections-2024',
    title: 'November Reflections: Slowing Down to Speed Up',
    date: '2024-11-20',
    excerpt: 'There\'s a paradox I keep running into as a developer and entrepreneur: the more I try to rush, the slower I actually go. This month, I\'ve been experimenting with intentional slowness...',
  },
  {
    slug: 'the-why-behind-the-garden',
    title: 'Why I\'m Building a Digital Garden Instead of a Blog',
    date: '2024-11-12',
    excerpt: 'Blogs have always felt too final to me. You write a post, publish it, and it becomes frozen in time. A digital garden feels different — more alive, more honest about the evolving nature of knowledge...',
  },
  {
    slug: 'learning-rust-week-three',
    title: 'Learning Rust: Week Three — Ownership Finally Clicked',
    date: '2024-11-05',
    excerpt: 'I\'ve been fighting with the borrow checker for three weeks now. Today something shifted. I was refactoring a small CLI tool and I realized I was thinking in ownership terms without even noticing...',
  },
  {
    slug: 'shipped-something-small',
    title: 'Shipped Something Small: A Gratitude Practice',
    date: '2024-10-28',
    excerpt: 'Not every launch needs to be a Product Hunt feature. Today I shipped a tiny thing — a CLI tool for managing my journaling habit. Twenty people use it. It makes me unreasonably happy...',
  },
  {
    slug: 'reading-list-october',
    title: 'October Reading: Books That Changed My Thinking',
    date: '2024-10-22',
    excerpt: 'I set a goal to read 24 books this year. As of October, I\'m at 19. Some have been forgettable; three have genuinely altered how I see the world. Here\'s what stood out...',
  },
  {
    slug: 'building-in-public-anxiety',
    title: 'The Quiet Anxiety of Building in Public',
    date: '2024-10-14',
    excerpt: 'Building in public sounds romantic in theory. You share your journey, attract early adopters, get accountability. In practice, there\'s this low-grade anxiety that comes with every post you publish...',
  },
];

// Notes categories
export const notesCategories = [
  {
    name: 'Programming',
    slug: 'programming',
    subcategories: [
      { name: 'JavaScript/TypeScript', slug: 'javascript-typescript' },
      { name: 'Rust', slug: 'rust' },
      { name: 'Go', slug: 'go' },
      { name: 'Python', slug: 'python' },
      { name: 'System Design', slug: 'system-design' },
    ],
  },
  {
    name: 'Web Development',
    slug: 'web-development',
    subcategories: [
      { name: 'Frontend', slug: 'frontend' },
      { name: 'Backend', slug: 'backend' },
      { name: 'CSS & Styling', slug: 'css-styling' },
      { name: 'Performance', slug: 'performance' },
    ],
  },
  {
    name: 'Entrepreneurship',
    slug: 'entrepreneurship',
    subcategories: [
      { name: 'Product Development', slug: 'product-development' },
      { name: 'Marketing', slug: 'marketing' },
      { name: 'Finance', slug: 'finance' },
    ],
  },
  {
    name: 'Personal Growth',
    slug: 'personal-growth',
    subcategories: [
      { name: 'Productivity', slug: 'productivity' },
      { name: 'Mental Models', slug: 'mental-models' },
      { name: 'Books', slug: 'books' },
    ],
  },
  {
    name: 'Tools & Software',
    slug: 'tools-software',
    subcategories: [
      { name: 'Dev Tools', slug: 'dev-tools' },
      { name: 'Productivity Apps', slug: 'productivity-apps' },
      { name: 'AI Tools', slug: 'ai-tools' },
    ],
  },
];

// Tags
export const allTags = [
  'astro', 'javascript', 'typescript', 'rust', 'go', 'python', 'react',
  'css', 'tailwindcss', 'web-dev', 'backend', 'frontend', 'programming',
  'entrepreneurship', 'indie-hacking', 'product', 'startups', 'design',
  'writing', 'learning', 'tools', 'netlify', 'serverless', 'edge',
  'microservices', 'performance', 'ux', 'career', 'lessons',
];

// All categories
export const allCategories = [
  { name: 'Web Development', slug: 'web-development', count: 4 },
  { name: 'Programming', slug: 'programming', count: 3 },
  { name: 'Entrepreneurship', slug: 'entrepreneurship', count: 2 },
  { name: 'Tools', slug: 'tools', count: 1 },
  { name: 'Career', slug: 'career', count: 1 },
];
