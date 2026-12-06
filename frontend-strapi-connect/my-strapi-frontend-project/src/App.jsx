
import { useEffect, useState } from "react";

const STRAPI_URL =
  import.meta.env.VITE_STRAPI_URL ||
  import.meta.env.VITE_API_URL ||
  "http://localhost:1337";

// Convert Strapi rich text into readable text
function getText(value) {
  if (!value) return "";

  if (typeof value === "string") return value;

  if (Array.isArray(value)) {
    return value.map((item) => getText(item)).filter(Boolean).join("\n\n");
  }

  if (typeof value === "object") {
    return value.text || getText(value.children) || "";
  }

  return "";
}

function App() {
  const [products, setProducts] = useState([]);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch articles from Strapi
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          `${STRAPI_URL}/api/products?populate=*`
        );

        if (!response.ok) {
          throw new Error(`API request failed: ${response.status}`);
        }

        const result = await response.json();

        setProducts(result.data || []);
      } catch (err) {
        console.error("Error fetching articles:", err);
        setError("Unable to load articles. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const featuredArticle = products[0];
  const latestArticles = products.slice(1);

  return (
    <div className="min-h-screen bg-[#f7f8f5] text-[#18251f]">

      {/* Navigation */}
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <a href="#" className="text-2xl font-black tracking-tight">
            Tech<span className="text-emerald-600">Sphere.</span>
          </a>

          <div className="hidden items-center gap-9 text-sm font-semibold text-gray-600 md:flex">
            <a href="#" className="transition hover:text-emerald-600">
              Home
            </a>
            <a href="#articles" className="transition hover:text-emerald-600">
              Articles
            </a>
            <a href="#about" className="transition hover:text-emerald-600">
              About
            </a>
          </div>

          <a
            href="#articles"
            className="rounded-full bg-[#18251f] px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            Explore Articles ↗
          </a>

        </nav>
      </header>

      <main>

        {/* Hero Section */}
        <section className="relative overflow-hidden bg-[#172820] text-white">

          {/* Decorative shapes */}
          <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full border border-emerald-400/20" />
          <div className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full border border-emerald-400/20" />
          <div className="pointer-events-none absolute bottom-0 right-1/4 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-[1.4fr_0.6fr] md:items-center md:py-32">

            <div>
              <div className="mb-7 flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-300">
                  Technology · Ideas · Innovation
                </p>
              </div>

              <h1 className="max-w-3xl text-5xl font-black leading-[1.12] tracking-tight md:text-7xl">
                Explore ideas.
                <br />
                Understand{" "}
                <span className="text-emerald-400">technology.</span>
              </h1>

              <p className="mt-8 max-w-xl text-base leading-8 text-gray-300 md:text-lg">
                A space for curious minds. Discover technology,
                development, productivity and ideas shaping our
                digital future.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#articles"
                  className="rounded-full bg-emerald-400 px-7 py-4 text-sm font-bold text-[#172820] transition hover:bg-emerald-300"
                >
                  Discover Articles →
                </a>

                <span className="text-sm text-gray-400">
                  Ideas worth exploring.
                </span>
              </div>
            </div>

            {/* Hero decorative panel */}
            <div className="hidden md:block">
              <div className="relative mx-auto max-w-sm rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">

                <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-300">
                  Think beyond
                </p>

                <div className="my-10 space-y-5">
                  <div className="h-2 w-full rounded-full bg-white/10" />
                  <div className="h-2 w-4/5 rounded-full bg-emerald-400/70" />
                  <div className="h-2 w-3/5 rounded-full bg-white/10" />
                </div>

                <p className="text-4xl font-black leading-tight">
                  Knowledge
                  <br />
                  <span className="text-emerald-400">starts here.</span>
                </p>

                <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-xs text-gray-400">
                    TECHSPHERE JOURNAL
                  </span>
                  <span className="text-xl text-emerald-400">✳</span>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* Introduction Strip */}
        <section className="border-b border-gray-200 bg-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6 py-7">

            <p className="text-sm font-semibold text-gray-600">
              A digital journal for learning and discovery.
            </p>

            <div className="flex flex-wrap gap-3">
              {["Technology", "Development", "Productivity", "Digital World"].map(
                (category) => (
                  <span
                    key={category}
                    className="rounded-full border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-600"
                  >
                    {category}
                  </span>
                )
              )}
            </div>

          </div>
        </section>

        {/* Featured Article */}
        <section className="mx-auto max-w-7xl px-6 py-20">

          <div className="mb-8 flex items-center gap-3">
            <span className="h-1 w-10 rounded-full bg-emerald-500" />
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-700">
              Editor's selection
            </p>
          </div>

          {loading && (
            <div className="rounded-3xl bg-white p-12 text-center text-gray-500">
              Loading featured article...
            </div>
          )}

          {!loading && featuredArticle && (
            <article className="relative overflow-hidden rounded-3xl bg-[#e8eee8] p-8 md:p-14">

              <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full border-[35px] border-emerald-900/5" />

              <div className="relative max-w-3xl">

                <span className="inline-block rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-800">
                  Featured article
                </span>

                <h2 className="mt-8 text-3xl font-black leading-tight tracking-tight md:text-5xl">
                  {featuredArticle.title}
                </h2>

                <p className="mt-6 max-w-2xl text-base leading-8 text-gray-600">
                  {featuredArticle.description}
                </p>

                <button
                  onClick={() => setSelectedArticle(featuredArticle)}
                  className="mt-9 rounded-full bg-[#18251f] px-7 py-4 text-sm font-bold text-white transition hover:bg-emerald-700"
                >
                  Read Featured Article →
                </button>

              </div>

              <div className="relative mt-12 flex items-center justify-between border-t border-gray-300/70 pt-5">
                <span className="text-xs font-bold tracking-widest text-gray-500">
                  TECHSPHERE JOURNAL
                </span>
                <span className="text-3xl font-black text-emerald-700">
                  01
                </span>
              </div>

            </article>
          )}

        </section>

        {/* Latest Articles */}
        <section id="articles" className="mx-auto max-w-7xl px-6 pb-24">

          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">

            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-emerald-700">
                Read. Learn. Discover.
              </p>

              <h2 className="text-3xl font-black tracking-tight md:text-5xl">
                Latest Articles<span className="text-emerald-600">.</span>
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-7 text-gray-500">
                Explore our collection of ideas, insights and practical
                knowledge from the digital world.
              </p>
            </div>

            <span className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-gray-600 shadow-sm">
              {products.length} Published Articles
            </span>

          </div>

          {error && (
            <div className="rounded-2xl bg-red-50 p-6 text-center text-red-600">
              {error}
            </div>
          )}

          {loading && (
            <p className="py-10 text-center text-gray-500">
              Loading articles...
            </p>
          )}

          {!loading && !error && latestArticles.length === 0 && (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center">
              <h3 className="text-xl font-bold">
                More articles are coming soon.
              </h3>
              <p className="mt-3 text-sm text-gray-500">
                Visit the featured article while we prepare more content.
              </p>
            </div>
          )}

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {latestArticles.map((product, index) => (
              <article
                key={product.documentId || product.id}
                className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl"
              >

                <div className="mb-8 flex items-center justify-between">
                  <span className="rounded-full bg-emerald-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-800">
                    Technology
                  </span>

                  <span className="text-sm font-bold text-gray-300">
                    0{index + 2}
                  </span>
                </div>

                <h3 className="text-xl font-bold leading-snug transition group-hover:text-emerald-700">
                  {product.title}
                </h3>

                <p className="mt-4 flex-grow text-sm leading-7 text-gray-500">
                  {product.description}
                </p>

                <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-5">

                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    TechSphere
                  </span>

                  <button
                    onClick={() => setSelectedArticle(product)}
                    className="text-sm font-bold text-emerald-700 transition hover:text-emerald-900"
                  >
                    Read Article →
                  </button>

                </div>

              </article>
            ))}

          </div>

        </section>

        {/* About Section */}
        <section id="about" className="bg-[#e8eee8] px-6 py-20">
          <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">

            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-emerald-700">
                About TechSphere
              </p>

              <h2 className="text-3xl font-black leading-tight md:text-4xl">
                Making technology easier to understand.
              </h2>
            </div>

            <p className="text-base leading-8 text-gray-600">
              TechSphere is a digital knowledge space created for curious
              minds. We explore technology, software development,
              productivity and the ideas shaping our connected world.
              Our goal is to make learning simple, useful and interesting.
            </p>

          </div>
        </section>

      </main>

      {/* Article Details Popup */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101a14]/75 p-5 backdrop-blur-sm"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-7 md:p-12"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="mb-8 flex items-center justify-between">
              <span className="rounded-full bg-emerald-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-800">
                Technology Article
              </span>

              <button
                onClick={() => setSelectedArticle(null)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-2xl text-gray-600 transition hover:bg-gray-200"
                aria-label="Close article"
              >
                ×
              </button>
            </div>

            <h2 className="text-3xl font-black leading-tight md:text-4xl">
              {selectedArticle.title}
            </h2>

            <div className="my-8 h-1 w-16 rounded-full bg-emerald-500" />

            <div className="whitespace-pre-line text-base leading-8 text-gray-600">
              {getText(
                selectedArticle.content || selectedArticle.description
              )}
            </div>

            <div className="mt-10 border-t border-gray-200 pt-6">
              <p className="text-sm font-bold text-emerald-700">
                TechSphere. — Ideas worth exploring.
              </p>
            </div>

          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#172820] px-6 py-12 text-white">

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-end">

          <div>
            <h2 className="text-2xl font-black tracking-tight">
              Tech<span className="text-emerald-400">Sphere.</span>
            </h2>

            <p className="mt-3 max-w-sm text-sm leading-7 text-gray-400">
              A space for ideas, technology, knowledge and innovation.
            </p>
          </div>

          <div className="flex flex-col gap-3 text-sm text-gray-400 md:items-end">
            <a href="#" className="transition hover:text-emerald-400">
              Back to top ↑
            </a>

            <p>© 2026 CreativeBits. All rights reserved.</p>
          </div>

        </div>

      </footer>

    </div>
  );
}

export default App;
