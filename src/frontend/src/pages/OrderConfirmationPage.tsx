import { useParams, useNavigate } from '@tanstack/react-router';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Package, ArrowRight } from 'lucide-react';

export default function OrderConfirmationPage() {
  const { orderId } = useParams({ strict: false });
  const navigate = useNavigate();

  return (
    <div className="container py-16 animate-fade-in">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-8">
          <div className="mx-auto w-20 h-20 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mb-4">
            <CheckCircle2 className="h-12 w-12 text-green-600 dark:text-green-300" />
          </div>
          <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">Order Confirmed!</h1>
          <p className="text-muted-foreground text-lg">Thank you for your order</p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center justify-center gap-2">
              <Package className="h-5 w-5" />
              Order #{orderId}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Your order has been successfully placed and is being processed. You will receive updates on your order status.
            </p>
            <div className="bg-muted/50 rounded-lg p-4">
              <p className="text-sm font-semibold mb-1">What's next?</p>
              <ul className="text-sm text-muted-foreground space-y-1 text-left">
                <li>• We'll prepare your plants with care</li>
                <li>• You'll receive a confirmation call</li>
                <li>• Track your order status anytime</li>
                <li>• Delivery within 2-3 business days</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button size="lg" onClick={() => navigate({ to: '/track-order' })}>
            Track Order
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline" onClick={() => navigate({ to: '/products' })}>
            Continue Shopping
          </Button>
        </div>
      </div>
    </div>
  );
}
