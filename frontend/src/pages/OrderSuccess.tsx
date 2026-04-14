import { Link } from 'react-router-dom';
import { CheckCircle, Home, Package } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

export function OrderSuccess() {
  const orderNumber = `PS5-${Date.now().toString().slice(-8)}`;
  const estimatedDelivery = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="container mx-auto min-h-screen px-4 py-20">
      <Card className="mx-auto max-w-2xl p-12 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-500/20">
          <CheckCircle className="h-12 w-12 text-green-500" />
        </div>
        
        <h1 className="mb-4">Order Placed Successfully!</h1>
        
        <p className="mb-8 text-muted-foreground">
          Thank you for your purchase! Your order has been confirmed and will be shipped soon.
        </p>

        <div className="mb-8 space-y-4 rounded-lg bg-secondary p-6 text-left">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Order Number:</span>
            <span className="font-semibold">{orderNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Estimated Delivery:</span>
            <span className="font-semibold">{estimatedDelivery}</span>
          </div>
        </div>

        <div className="mb-8 text-sm text-muted-foreground">
          <div className="flex items-center justify-center gap-2">
            <Package className="h-4 w-4" />
            <span>A confirmation email has been sent to your email address</span>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link to="/">
            <Button className="gap-2" size="lg">
              <Home className="h-5 w-5" />
              Back to Home
            </Button>
          </Link>
          <Link to="/controllers">
            <Button variant="outline" size="lg">
              Continue Shopping
            </Button>
          </Link>
        </div>

        <div className="mt-12 rounded-lg border border-border p-6">
          <h3 className="mb-2">What's Next?</h3>
          <p className="text-sm text-muted-foreground">
            You can track your order status by logging into your account. We'll send you updates via email as your order is processed and shipped.
          </p>
        </div>
      </Card>
    </div>
  );
}
