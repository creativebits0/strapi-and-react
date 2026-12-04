
const articles = [
  {
    id: 1,
    title: "Understanding Headless CMS Architecture",
    description:
      "A beginner-friendly breakdown of how decoupling your backend content from your frontend interface improves flexibility and speed.",
    content:
      "Unlike traditional monolithic platforms where content management and visual presentation are tightly coupled, a headless CMS stores structured data and delivers it via REST or GraphQL APIs. This separation allows developers to build fast, modern user interfaces using frameworks like React or Next.js while content editors manage text and media in a clean, familiar dashboard.",
    cover: "/images/headless-cms.jfif",
  },
  {
    id: 2,
    title: "Speeding Up React Apps with Lazy Loading and Code Splitting",
    description:
      "Simple techniques to shrink initial bundle sizes and improve Core Web Vitals.",
    content:
      "As single-page applications grow, shipping a massive JavaScript bundle slows down initial page loads. Using React.lazy alongside Suspense allows you to split your code at the route or component level, ensuring users only download the code required for the specific view they are currently visiting.",
    cover: "/images/react-performance.jfif",
  },
  {
    id: 3,
    title: "How Asynchronous Work Boosts Deep Focus",
    description:
      "Discover why stepping away from constant real-time messaging leads to higher-quality output and better work-life balance.",
    content:
      "Asynchronous work allows team members to contribute on their own schedules without expecting immediate replies. By replacing unnecessary status meetings with clear written documentation, developers and creatives gain uninterrupted blocks of time for deep problem-solving. This approach not only reduces burnout across distributed teams but also creates a searchable knowledge base that benefits future hires.",
    cover: "/images/async-work.jfif",
  },
];

export default articles;
