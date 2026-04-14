import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Star, Check, ArrowLeft, Truck, Shield, RefreshCw } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { useCart } from '../contexts/CartContext';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { toast } from 'sonner';
import { normalizeProduct, productsAPI } from '../services/api';
import type { Product } from '../lib/types';

export function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [similarProducts, setSimilarProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) {
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        const response = await productsAPI.getById(id);
        const selectedProduct = normalizeProduct(response.data);
        setProduct(selectedProduct);

        const productsResponse = await productsAPI.getAll({ limit: 8 });
        const allProducts = Array.isArray(productsResponse.data)
          ? productsResponse.data.map(normalizeProduct).filter((p) => p.id && p.id !== selectedProduct.id)
          : [];
        setSimilarProducts(allProducts.slice(0, 3));
      } catch (error) {
        setProduct(null);
        setSimilarProducts([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (isLoading) {
    return (
      <div className="container mx-auto min-h-screen bg-[#10141D] px-4 py-20 text-center">
        <p className="text-gray-300">Loading product details...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto min-h-screen bg-[#10141D] px-4 py-20 text-center text-white">
        <h1 className="mb-4">Product Not Found</h1>
        <p className="mb-8 text-gray-300">
          Sorry, we couldn't find the product you're looking for.
        </p>
        <Link to="/controllers">
          <Button>Back to Controllers</Button>
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${quantity}x ${product.name} added to cart!`);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    window.location.href = '/cart';
  };

  return (
    <div className="container mx-auto min-h-screen bg-[#10141D] px-4 py-8 text-white">
      {/* Breadcrumb */}
      <div className="mb-6 flex items-center gap-2 text-sm text-gray-300">
        <Link to="/" className="hover:text-foreground">
          Home
        </Link>
        <span>/</span>
        <Link to="/controllers" className="hover:text-foreground">
          Controllers
        </Link>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </div>

      <Link to="/controllers" className="mb-6 inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white">
        <ArrowLeft className="h-4 w-4" />
        Back to Controllers
      </Link>

      {/* Product Details */}
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Product Image */}
        <div className="space-y-4">
          <Card className="overflow-hidden">
            <div className="aspect-square bg-[#191F2F] p-8">
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="h-full w-full object-contain"
                loading="lazy"
              />
            </div>
          </Card>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <div className="mb-2 inline-block rounded-full bg-primary/20 px-3 py-1 text-sm text-primary">
              {product.color}
            </div>
            <h1 className="mb-4">{product.name}</h1>
            
            {/* Rating */}
            <div className="mb-4 flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating)
                        ? 'fill-yellow-500 text-yellow-500'
                        : 'text-gray-600'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-300">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="text-4xl font-bold text-primary">${product.price}</div>
              <p className="mt-2 text-sm text-gray-300">
                {product.stock > 20 ? 'In Stock' : `Only ${product.stock} left in stock`}
              </p>
            </div>

            {/* Description */}
            <p className="mb-6 text-gray-300">{product.description}</p>

            {/* Quantity and Actions */}
            <div className="mb-6 flex flex-wrap items-center gap-4">
              <div className="flex items-center rounded-lg border border-white/10 bg-[#191F2F]">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 hover:bg-white/5"
                >
                  -
                </button>
                <span className="min-w-[60px] text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="px-4 py-2 hover:bg-white/5"
                >
                  +
                </button>
              </div>
              <Button onClick={handleAddToCart} className="flex-1 gap-2" size="lg">
                <ShoppingCart className="h-5 w-5" />
                Add to Cart
              </Button>
              <Button onClick={handleBuyNow} variant="outline" className="flex-1" size="lg">
                Buy Now
              </Button>
            </div>

            {/* Shipping Info */}
            <div className="space-y-3 rounded-2xl border border-white/10 bg-[#191F2F] p-4">
              <div className="flex items-center gap-3 text-sm">
                <Truck className="h-5 w-5 text-primary" />
                <div>
                  <div className="font-medium">Free Shipping</div>
                  <div className="text-gray-300">On orders over $50</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Shield className="h-5 w-5 text-primary" />
                <div>
                  <div className="font-medium">1 Year Warranty</div>
                  <div className="text-gray-300">Official PlayStation warranty</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <RefreshCw className="h-5 w-5 text-primary" />
                <div>
                  <div className="font-medium">30-Day Returns</div>
                  <div className="text-gray-300">Easy return policy</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="mt-12">
        <h2 className="mb-6">Technical Features</h2>
        <Card className="p-6">
          <div className="grid gap-4 md:grid-cols-2">
            {product.features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary/20">
                  <Check className="h-3 w-3 text-primary" />
                </div>
                <span className="text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Similar Products */}
      {similarProducts.length > 0 && (
        <div className="mt-12">
          <h2 className="mb-6">You May Also Like</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similarProducts.map((p) => (
              <Card key={p.id} className="overflow-hidden">
                <Link to={`/product/${p.id}`}>
                  <div className="aspect-square bg-[#191F2F] p-6">
                    <ImageWithFallback
                      src={p.image}
                      alt={p.name}
                      className="h-full w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="mb-2 line-clamp-2">{p.name}</h3>
                    <div className="text-xl font-semibold text-primary">${p.price}</div>
                  </div>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
