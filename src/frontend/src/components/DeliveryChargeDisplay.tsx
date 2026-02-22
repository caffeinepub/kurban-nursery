import { Card, CardContent } from '@/components/ui/card';
import { Truck, Info } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface DeliveryChargeDisplayProps {
  charge: number;
}

export default function DeliveryChargeDisplay({ charge }: DeliveryChargeDisplayProps) {
  return (
    <Card className="bg-accent/10">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Truck className="h-5 w-5 text-primary" />
            <span className="font-semibold">Delivery Charge</span>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="h-4 w-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="text-sm">Free delivery within 5km</p>
                  <p className="text-sm">₹50 for deliveries beyond 5km</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <span className="text-lg font-bold text-primary">
            {charge === 0 ? 'FREE' : `₹${charge}`}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
