import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Banknote, Smartphone } from 'lucide-react';
import { SiGooglepay, SiPhonepe } from 'react-icons/si';

interface PaymentMethodSelectorProps {
  selectedMethod: string;
  onMethodChange: (method: string) => void;
}

export default function PaymentMethodSelector({ selectedMethod, onMethodChange }: PaymentMethodSelectorProps) {
  return (
    <RadioGroup value={selectedMethod} onValueChange={onMethodChange}>
      <Card className={`cursor-pointer transition-all ${selectedMethod === 'COD' ? 'ring-2 ring-primary' : ''}`}>
        <CardContent className="p-4">
          <div className="flex items-center space-x-3">
            <RadioGroupItem value="COD" id="cod" />
            <Label htmlFor="cod" className="flex items-center gap-3 cursor-pointer flex-1">
              <div className="rounded-full bg-primary/10 p-2">
                <Banknote className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold">Cash on Delivery</p>
                <p className="text-sm text-muted-foreground">Pay when you receive your order</p>
              </div>
            </Label>
          </div>
        </CardContent>
      </Card>

      <Card className={`cursor-pointer transition-all ${selectedMethod === 'UPI' ? 'ring-2 ring-primary' : ''}`}>
        <CardContent className="p-4">
          <div className="flex items-center space-x-3">
            <RadioGroupItem value="UPI" id="upi" />
            <Label htmlFor="upi" className="flex items-center gap-3 cursor-pointer flex-1">
              <div className="rounded-full bg-primary/10 p-2">
                <Smartphone className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-semibold">UPI Payment</p>
                <p className="text-sm text-muted-foreground mb-2">Pay using UPI apps</p>
                <div className="flex gap-3">
                  <SiGooglepay className="h-6 w-6" />
                  <SiPhonepe className="h-6 w-6" />
                </div>
              </div>
            </Label>
          </div>
        </CardContent>
      </Card>
    </RadioGroup>
  );
}
