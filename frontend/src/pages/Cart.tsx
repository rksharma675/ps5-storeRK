import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { useCart } from '../contexts/CartContext';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Cart() {
  const { cart, updateQuantity, removeFromCart, getCartTotal } = useCart();

  const subtotal = getCartTotal();
  const shipping = subtotal > 0 ? (subtotal >= 100 ? 0 : 9.99) : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (cart.length === 0) {
    return (
      <div className="container mx-auto min-h-screen bg-[#10141D] px-4 py-20 text-white">
        <Card className="mx-auto max-w-md p-12 text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/20">
            <ShoppingBag className="h-10 w-10 text-primary" />
          </div>
          <h2 className="mb-2">Your Cart is Empty</h2>
          <p className="mb-6 text-gray-300">
            Looks like you haven't added any controllers yet.
          </p>
          <Link to="/controllers">
            <Button className="gap-2">
              Browse Controllers
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto min-h-screen bg-[#10141D] px-4 py-8 text-white">
      <h1 className="mb-8">Shopping Cart</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="space-y-4 lg:col-span-2">
          {cart.map((item) => (
            <Card key={item.product.id} className="border-white/10 bg-[#191F2F] p-4">
              <div className="flex gap-4">
                {/* Product Image */}
                <Link
                  to={`/product/${item.product.id}`}
                  className="flex-shrink-0"
                >
                  <div className="h-24 w-24 overflow-hidden rounded-lg bg-[#191F2F]">
                    <ImageWithFallback
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </Link>

                {/* Product Info */}
                <div className="flex flex-1 flex-col">
                  <Link
                    to={`/product/${item.product.id}`}
                    className="mb-1 hover:text-primary"
                  >
                    <h3>{item.product.name}</h3>
                  </Link>
                  <div className="mb-2 inline-block w-fit rounded-full bg-[#00439C]/20 px-3 py-1 text-xs text-[#00439C]">
                    {item.product.color}
                  </div>
                  <div className="mt-auto flex items-center gap-4">
                    {/* Quantity Controls */}
                    <div className="flex items-center rounded-lg border border-white/10 bg-[#191F2F]">
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                        className="px-3 py-1 hover:bg-white/5"
                      >
                        -
                      </button>
                      <span className="min-w-[40px] text-center text-sm">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            Math.min(item.product.stock, item.quantity + 1)
                          )
                        }
                        className="px-3 py-1 hover:bg-white/5"
                      >
                        +
                      </button>
                    </div>

                    {/* Price */}
                    <div className="font-semibold text-primary">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </div>

                    {/* Remove Button */}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="ml-auto text-destructive hover:bg-destructive/10 hover:text-destructive"
                      onClick={() => removeFromCart(item.product.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-20 border-white/10 bg-[#191F2F] p-6">
            <h2 className="mb-6">Order Summary</h2>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-300">Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-300">Shipping</span>
                <span>
                  {shipping === 0 ? (
                    <span className="text-primary">Free</span>
                  ) : (
                    `$${shipping.toFixed(2)}`
                  )}
                </span>
              </div>
              {subtotal < 100 && subtotal > 0 && (
                <div className="rounded-lg border border-[#00439C]/40 bg-[#00439C]/15 p-3 text-xs text-blue-300">
                  Add ${(100 - subtotal).toFixed(2)} more for free shipping!
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-gray-300">Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-border pt-4">
                <div className="mb-6 flex justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="text-2xl font-bold text-primary">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>
              <Link to="/checkout" className="block">
                <Button className="w-full gap-2" size="lg">
                  Proceed to Checkout
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/controllers" className="block">
                <Button variant="outline" className="w-full">
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
