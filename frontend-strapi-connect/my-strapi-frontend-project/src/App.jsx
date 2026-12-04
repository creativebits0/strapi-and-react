
import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:1337/api/products?populate=cover")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load articles");
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data.data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  const featuredArticle = products[0];
  const latestArticles = products.slice(1);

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

          {loading && (
            <p className="py-10 text-gray-500">Loading featured article...</p>
          )}

          {error && (
            <p className="py-10 text-red-600">{error}</p>
          )}

          {!loading && featuredArticle && (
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
                {featuredArticle.cover?.url && (
                  <img
                    src={`http://localhost:1337${featuredArticle.cover.url}`}
                    alt={featuredArticle.title}
                    className="h-full min-h-64 w-full object-cover"
                  />
                )}
              </div>

            </article>
          )}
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

          {!loading && (
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

              {products.map((product, index) => (
                <article
                  key={product.documentId}
                  className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >

                  <div className="h-52 overflow-hidden bg-gray-100">
                    {product.cover?.url && (
                      <img
                        src={`http://localhost:1337${product.cover.url}`}
                        alt={product.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    )}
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

                    <a
                      href="#"
                      className="mt-6 inline-block text-sm font-bold text-emerald-700 hover:text-emerald-900"
                    >
                      Read Article →
                    </a>

                  </div>
                </article>
              ))}

            </div>
          )}

        </section>

      </main>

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
