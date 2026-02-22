import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Clock, Package, Truck } from 'lucide-react';

interface OrderStatusDisplayProps {
  status: string;
}

export default function OrderStatusDisplay({ status }: OrderStatusDisplayProps) {
  const getStatusInfo = (status: string) => {
    const lowerStatus = status.toLowerCase();
    
    if (lowerStatus.includes('delivered')) {
      return {
        icon: <CheckCircle2 className="h-8 w-8 text-green-500" />,
        title: 'Delivered',
        description: 'Your order has been delivered successfully!',
        progress: 100,
      };
    } else if (lowerStatus.includes('out for delivery')) {
      return {
        icon: <Truck className="h-8 w-8 text-blue-500" />,
        title: 'Out for Delivery',
        description: 'Your order is on its way to you!',
        progress: 75,
      };
    } else if (lowerStatus.includes('confirmed') || lowerStatus.includes('processing')) {
      return {
        icon: <Package className="h-8 w-8 text-orange-500" />,
        title: 'Processing',
        description: 'Your order is being prepared for delivery.',
        progress: 50,
      };
    } else {
      return {
        icon: <Clock className="h-8 w-8 text-yellow-500" />,
        title: 'Pending',
        description: 'Your order has been received and is being processed.',
        progress: 25,
      };
    }
  };

  const statusInfo = getStatusInfo(status);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Order Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          {statusInfo.icon}
          <div>
            <h3 className="font-semibold text-lg">{statusInfo.title}</h3>
            <p className="text-sm text-muted-foreground">{statusInfo.description}</p>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progress</span>
            <span className="font-semibold">{statusInfo.progress}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-500"
              style={{ width: `${statusInfo.progress}%` }}
            />
          </div>
        </div>

        <div className="pt-4 border-t space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <div className={`h-2 w-2 rounded-full ${statusInfo.progress >= 25 ? 'bg-primary' : 'bg-muted'}`} />
            <span className={statusInfo.progress >= 25 ? 'text-foreground' : 'text-muted-foreground'}>
              Order Placed
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className={`h-2 w-2 rounded-full ${statusInfo.progress >= 50 ? 'bg-primary' : 'bg-muted'}`} />
            <span className={statusInfo.progress >= 50 ? 'text-foreground' : 'text-muted-foreground'}>
              Order Confirmed
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className={`h-2 w-2 rounded-full ${statusInfo.progress >= 75 ? 'bg-primary' : 'bg-muted'}`} />
            <span className={statusInfo.progress >= 75 ? 'text-foreground' : 'text-muted-foreground'}>
              Out for Delivery
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className={`h-2 w-2 rounded-full ${statusInfo.progress >= 100 ? 'bg-primary' : 'bg-muted'}`} />
            <span className={statusInfo.progress >= 100 ? 'text-foreground' : 'text-muted-foreground'}>
              Delivered
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
