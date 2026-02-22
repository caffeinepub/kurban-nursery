import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import OrderStatusDisplay from '../components/OrderStatusDisplay';
import { useQuery } from '@tanstack/react-query';
import { useActor } from '../hooks/useActor';
import { Search } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

export default function OrderTrackingPage() {
  const [orderId, setOrderId] = useState('');
  const [searchOrderId, setSearchOrderId] = useState<string | null>(null);
  const { actor } = useActor();

  const { data: orderStatus, isLoading, error } = useQuery({
    queryKey: ['order-status', searchOrderId],
    queryFn: async () => {
      if (!actor || !searchOrderId) return null;
      return actor.trackOrder(BigInt(searchOrderId));
    },
    enabled: !!actor && !!searchOrderId,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderId.trim()) {
      setSearchOrderId(orderId.trim());
    }
  };

  return (
    <div className="container py-8 animate-fade-in">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">Track Your Order</h1>
        <p className="text-muted-foreground mb-8">Enter your order ID to check the status</p>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Order ID</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSearch} className="flex gap-3">
              <div className="flex-1">
                <Label htmlFor="orderId" className="sr-only">
                  Order ID
                </Label>
                <Input
                  id="orderId"
                  type="text"
                  placeholder="Enter your order ID"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                />
              </div>
              <Button type="submit" disabled={!orderId.trim() || isLoading}>
                <Search className="h-4 w-4 mr-2" />
                {isLoading ? 'Searching...' : 'Track'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Order not found. Please check your order ID and try again.
            </AlertDescription>
          </Alert>
        )}

        {orderStatus && <OrderStatusDisplay status={orderStatus} />}

        {!searchOrderId && (
          <Card className="bg-muted/30">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2">Need help?</h3>
              <p className="text-sm text-muted-foreground mb-3">
                You can find your order ID in the confirmation page after placing an order, or in your order confirmation message.
              </p>
              <p className="text-sm text-muted-foreground">
                For any queries, contact us at: <strong>9761265432</strong>
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
