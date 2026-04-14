import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter } from './ui/card';
import { Product } from '../lib/types';
import { useCart } from '../contexts/CartContext';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const placeholderImage =
    "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=1000";

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <Link to={`/product/${product.id}`}>
      <Card className="group overflow-hidden rounded-2xl border-transparent bg-[#191F2F] transition-all duration-300 hover:-translate-y-1 hover:border-blue-600/30 hover:shadow-2xl">
        <CardContent className="p-0">
          <div className="relative aspect-square overflow-hidden bg-[#191F2F]">
            <ImageWithFallback
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
              onError={(event) => {
                event.currentTarget.src = placeholderImage;
              }}
            />
            {product.stock < 20 && (
              <div className="absolute right-3 top-3 rounded-full bg-red-600/90 px-3 py-1 text-xs text-white">
                Low Stock
              </div>
            )}
          </div>
          <div className="p-4">
            <div className="mb-2 flex items-center gap-1 text-sm text-gray-300">
              <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
              <span>{product.rating}</span>
              <span>({product.reviews})</span>
            </div>
            <h3 className="mb-2 line-clamp-2 min-h-[3rem] text-white">{product.name}</h3>
            <div className="flex items-center gap-2">
              <span className="inline-block rounded-full bg-[#00439C]/20 px-3 py-1 text-xs text-[#00439C]">
                {product.color}
              </span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex items-center justify-between p-4 pt-0">
          <div className="text-2xl font-semibold text-gray-300">${product.price}</div>
          <Button
            onClick={handleAddToCart}
            size="sm"
            className="gap-2"
          >
            <ShoppingCart className="h-4 w-4" />
            Add to Cart
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
