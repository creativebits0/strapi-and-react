
import { useState } from "react";

const products = [
  {
    documentId: "article-1",
    title: "Understanding Headless CMS Architecture",
    description:
      "A beginner-friendly breakdown of how headless CMS separates content management from frontend presentation, giving developers more flexibility.",
    cover: {
      url: "/uploads/images_4e30d52fec.jfif",
    },
  },
  {
    documentId: "article-2",
    title: "Speeding Up React Apps with Lazy Loading and Code Splitting",
    description:
      "Discover techniques to reduce bundle size, improve loading speed and enhance your React application's performance.",
    cover: {
      url: "/uploads/images_1_6d07b7bcb5.jfif",
    },
  },
  {
    documentId: "article-3",
    title: "How Asynchronous Work Boosts Deep Focus",
    description:
      "Explore how asynchronous communication helps teams protect deep work, improve productivity and maintain a better work-life balance.",
    cover: {
      url: "/uploads/images_2_abf2bd5b23.jfif",
    },
  },
];

function App() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  const featuredArticle = products[0];

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#20251f]">

      {/* Navigation */}
      <header className="border-b border-gray-200 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <a href="/" className="text-2xl font-black tracking-tight">
            Tech<span className="text-emerald-600">Journal.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium text-gray-600 md:flex">
            <a href="#" className="hover:text-emerald-600">Home</a>
            <a href="#articles" className="hover:text-emerald-600">Articles</a>
            <a href="#about" className="hover:text-emerald-600">About</a>
          </div>

          <a
            href="#articles"
            className="rounded-full bg-[#20251f] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            Explore Articles
          </a>

        </nav>
      </header>

      {/* Hero Section */}
      <main className="mx-auto max-w-7xl px-6">

        <section className="py-16 md:py-24">
          <div className="mb-8">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
              Ideas for the digital world
            </p>

            <h1 className="max-w-4xl text-5xl font-black leading-tight tracking-tight md:text-7xl">
              Explore ideas.
              <br />
              Understand <span className="text-emerald-700">technology.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-500">
              Discover practical insights, development tips and fresh
              perspectives on the technology shaping our world.
            </p>
          </div>

          {/* Featured Article */}
          <article className="grid overflow-hidden rounded-3xl bg-[#e8eee7] md:grid-cols-2">

            <div className="flex flex-col justify-center p-8 md:p-14">
              <span className="mb-6 w-fit rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-800">
                Featured Article
              </span>

              <h2 className="text-3xl font-bold leading-tight md:text-4xl">
                {featuredArticle.title}
              </h2>

              <p className="mt-5 leading-7 text-gray-600">
                {featuredArticle.description}
              </p>

              <a
                href="#articles"
                className="mt-8 w-fit rounded-full bg-[#20251f] px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                Discover More →
              </a>
            </div>

            <div className="min-h-64 overflow-hidden md:min-h-full">
              <img
                src={featuredArticle.cover.url}
                alt={featuredArticle.title}
                className="h-full min-h-64 w-full object-cover"
              />
            </div>

          </article>
        </section>

        {/* Latest Articles */}
        <section id="articles" className="pb-24">

          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-widest text-emerald-700">
                From our blog
              </p>

              <h2 className="text-3xl font-black tracking-tight md:text-4xl">
                Latest Articles
              </h2>
            </div>

            <p className="text-sm text-gray-500">
              {products.length} articles published
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

            {products.map((product) => (
              <article
                key={product.documentId}
                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >

                <div className="h-52 overflow-hidden bg-gray-100">
                  <img
                    src={product.cover.url}
                    alt={product.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-7">

                  <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                    Technology
                  </span>

                  <h3 className="mt-4 text-xl font-bold leading-snug transition group-hover:text-emerald-700">
                    {product.title}
                  </h3>

                  <p className="mt-4 line-clamp-3 text-sm leading-7 text-gray-500">
                    {product.description}
                  </p>

                  <button
                    onClick={() => setSelectedArticle(product)}
                    className="mt-6 inline-block text-sm font-bold text-emerald-700 hover:text-emerald-900"
                  >
                    Read Article →
                  </button>

                </div>
              </article>
            ))}

          </div>

        </section>

      </main>

      {/* Article Details */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-5">
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-8">

            <button
              onClick={() => setSelectedArticle(null)}
              className="float-right text-2xl font-bold text-gray-500 hover:text-black"
              aria-label="Close article"
            >
              ×
            </button>

            <img
              src={selectedArticle.cover.url}
              alt={selectedArticle.title}
              className="mb-6 h-64 w-full rounded-xl object-cover"
            />

            <h2 className="text-3xl font-bold">
              {selectedArticle.title}
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              {selectedArticle.description}
            </p>

          </div>
        </div>
      )}

      {/* Footer */}
      <footer id="about" className="bg-[#20251f] px-6 py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row">

          <div>
            <h2 className="text-2xl font-black">
              Tech<span className="text-emerald-400">Journal.</span>
            </h2>
            <p className="mt-3 text-sm text-gray-400">
              Ideas, insights and technology.
            </p>
          </div>

          <p className="self-end text-sm text-gray-400">
            © 2026 CreativeBits. All rights reserved.
          </p>

        </div>
      </footer>

    </div>
  );
}

export default App;
