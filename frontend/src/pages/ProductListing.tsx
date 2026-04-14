import { useEffect, useMemo, useState } from "react";
import { ProductCard } from "../components/ProductCard";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { SlidersHorizontal } from "lucide-react";
import { normalizeProduct } from "../services/api";
import type { Product } from "../lib/types";

export function ProductListing() {
  const [colorFilter, setColorFilter] = useState<string>("all");
  const [priceFilter, setPriceFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("popularity");
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const response = await fetch("http://localhost:5000/api/products");
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const payload = await response.json();
        const apiProducts = Array.isArray(payload.data) ? payload.data : [];
        const normalizedProducts = apiProducts.map(normalizeProduct).filter((p) => p.id);
        console.log(normalizedProducts);
        setProducts(normalizedProducts);
        setErrorMessage("");
      } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : "Failed to fetch products");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Get unique colors
  const colors = useMemo(() => {
    const uniqueColors = [...new Set(products.map((p) => p.color))];
    return ["all", ...uniqueColors];
  }, [products]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Apply color filter
    if (colorFilter !== "all") {
      filtered = filtered.filter((p) => p.color === colorFilter);
    }

    // Apply price filter
    if (priceFilter === "under-70") {
      filtered = filtered.filter((p) => p.price < 70);
    } else if (priceFilter === "70-75") {
      filtered = filtered.filter((p) => p.price >= 70 && p.price <= 75);
    } else if (priceFilter === "over-75") {
      filtered = filtered.filter((p) => p.price > 75);
    }

    // Sort products
    if (sortBy === "price-low") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === "popularity") {
      filtered.sort((a, b) => b.reviews - a.reviews);
    } else if (sortBy === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    return filtered;
  }, [products, colorFilter, priceFilter, sortBy]);

  if (isLoading) {
    return (
      <div className="container mx-auto min-h-screen bg-[#10141D] px-4 py-8">
        <div className="text-sm text-gray-300">Loading products...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto min-h-screen bg-[#10141D] px-4 py-8 text-white">
      {/* Header */}
      <div className="mb-8">
        <h1 className="mb-2">PS5 DualSense Controllers</h1>
        <p className="text-gray-300">
          Browse our complete collection of PlayStation 5 controllers
        </p>
      </div>

      {/* Filters and Sort */}
      <div className="mb-8 flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-[#191F2F] p-4 shadow-xl">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-5 w-5 text-gray-300" />
          <span className="font-medium">Filters:</span>
        </div>

        <div className="flex flex-1 flex-wrap items-center gap-3">
          {/* Color Filter */}
          <div className="w-[160px]">
            <Select value={colorFilter} onValueChange={setColorFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Color" />
              </SelectTrigger>
              <SelectContent>
                {colors.map((color) => (
                  <SelectItem key={color} value={color}>
                    {color === 'all' ? 'All Colors' : color}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Price Filter */}
          <div className="w-[160px]">
            <Select value={priceFilter} onValueChange={setPriceFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Price Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Prices</SelectItem>
                <SelectItem value="under-70">Under $70</SelectItem>
                <SelectItem value="70-75">$70 - $75</SelectItem>
                <SelectItem value="over-75">Over $75</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Sort */}
          <div className="ml-auto w-[180px]">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popularity">Most Popular</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6 text-sm font-medium text-gray-300">
        Products Found: {filteredProducts.length}
      </div>

      {errorMessage ? (
        <div className="mb-6 rounded-lg border border-red-500/30 bg-red-900/30 p-3 text-sm text-red-300">
          {errorMessage}
        </div>
      ) : null}

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex min-h-[400px] items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#191F2F]">
          <div className="text-center">
            <p className="text-lg text-gray-300">No products found</p>
            <p className="text-sm text-gray-300">Try adjusting your filters</p>
          </div>
        </div>
      )}
    </div>
  );
}
