import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "../components/ui/button";
import { ProductCard } from "../components/ProductCard";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { normalizeProduct, productsAPI } from "../services/api";
import type { Product } from "../lib/types";

export function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const response = await productsAPI.getFeatured();
        const data = Array.isArray(response.data) ? response.data : [];
        setFeaturedProducts(data.map(normalizeProduct).filter((product) => product.id).slice(0, 4));
      } catch {
        const fallback = await productsAPI.getAll({ limit: 4 });
        const data = Array.isArray(fallback.data) ? fallback.data : [];
        setFeaturedProducts(data.map(normalizeProduct).filter((product) => product.id).slice(0, 4));
      }
    };

    fetchFeaturedProducts();
  }, []);

  return (
    <div className="min-h-screen bg-[#10141D] text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#10141D]">
        <div className="container mx-auto px-4 py-20">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="space-y-6">
              <div className="inline-block rounded-full border border-white/10 bg-[#191F2F] px-4 py-2 text-sm text-gray-300">
                New Generation Gaming
              </div>
              <h1 className="bg-gradient-to-r from-white to-[#00439C] bg-clip-text text-5xl font-bold leading-tight text-transparent lg:text-6xl">
                EXPERIENCE THE FUTURE OF GAME CONTROL
              </h1>
              <p className="text-lg text-gray-300">
                Discover the revolutionary PlayStation 5 DualSense wireless controller.
                Feel every moment with haptic feedback and adaptive triggers.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/controllers">
                  <Button size="lg" className="gap-2">
                    Shop Controllers
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline">
                  Learn More
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 rounded-full bg-[#00439C]/20 blur-3xl" />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1617864064479-f203fc7897c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbGF5c3RhdGlvbiUyMDUlMjBjb250cm9sbGVyJTIwd2hpdGV8ZW58MXx8fHwxNzcwNzAwMTc3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="PS5 DualSense Controller"
                className="relative z-10 w-full rounded-2xl"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="mb-12 flex items-center justify-between">
          <div>
            <h2 className="mb-2 text-3xl font-semibold text-white">Featured Controllers</h2>
            <p className="text-gray-300">
              Choose from our collection of premium DualSense controllers
            </p>
          </div>
          <Link to="/controllers">
            <Button variant="outline" className="gap-2">
              View All
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-white/10 bg-[#191F2F] py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-semibold text-white">Why Choose DualSense?</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="space-y-3 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
                <svg
                  className="h-8 w-8 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3>Haptic Feedback</h3>
              <p className="text-sm text-gray-300">
                Experience dynamic sensations that bring games to life with immersive haptic feedback technology.
              </p>
            </div>

            <div className="space-y-3 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
                <svg
                  className="h-8 w-8 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                  />
                </svg>
              </div>
              <h3>Adaptive Triggers</h3>
              <p className="text-sm text-gray-300">
                Feel varying levels of force and tension as you interact with in-game gear and environments.
              </p>
            </div>

            <div className="space-y-3 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
                <svg
                  className="h-8 w-8 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                  />
                </svg>
              </div>
              <h3>Built-in Microphone</h3>
              <p className="text-sm text-gray-300">
                Chat with friends online using the built-in microphone or by connecting a headset to the jack.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
