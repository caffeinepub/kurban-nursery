import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useCart } from '../hooks/useCart';
import { useActor } from '../hooks/useActor';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import OrderForm, { OrderFormData } from '../components/OrderForm';
import PaymentMethodSelector from '../components/PaymentMethodSelector';
import DeliveryChargeDisplay from '../components/DeliveryChargeDisplay';
import { calculateDeliveryCharge } from '../utils/deliveryCalculator';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { actor } = useActor();
  const { data: cartItems } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);

  const [formData, setFormData] = useState<OrderFormData>({
    customerName: '',
    mobile: '',
    address: '',
    landmark: '',
    pin: '',
  });

  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [errors, setErrors] = useState<Partial<Record<keyof OrderFormData, string>>>({});

  const deliveryCharge = calculateDeliveryCharge(formData.pin);
  const subtotal = cartItems?.reduce((sum, item) => sum + Number(item.product.price) * Number(item.quantity), 0) || 0;
  const total = subtotal + deliveryCharge;

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof OrderFormData, string>> = {};

    if (!formData.customerName.trim()) {
      newErrors.customerName = 'Name is required';
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^\d{10}$/.test(formData.mobile)) {
      newErrors.mobile = 'Please enter a valid 10-digit mobile number';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }

    if (!formData.landmark.trim()) {
      newErrors.landmark = 'Landmark is required';
    }

    if (!formData.pin.trim()) {
      newErrors.pin = 'Pin code is required';
    } else if (!/^\d{6}$/.test(formData.pin)) {
      newErrors.pin = 'Please enter a valid 6-digit pin code';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const placeOrderMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      const orderId = await actor.placeOrder(
        formData.customerName,
        formData.mobile,
        formData.address,
        formData.landmark,
        formData.pin,
        paymentMethod
      );
      return orderId;
    },
    onSuccess: (orderId) => {
      toast.success('Order placed successfully!');
      navigate({ to: '/order-confirmation/$orderId', params: { orderId: orderId.toString() } });
      setIsProcessing(false);
    },
    onError: (error) => {
      toast.error('Failed to place order', {
        description: error instanceof Error ? error.message : 'Please try again.',
      });
      setIsProcessing(false);
    },
  });

  const handlePlaceOrder = () => {
    if (!validateForm()) {
      toast.error('Please fill in all required fields correctly');
      return;
    }

    if (!cartItems || cartItems.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    setIsProcessing(true);
    placeOrderMutation.mutate();
  };

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="container py-16 text-center">
        <p className="text-muted-foreground mb-4">Your cart is empty. Add items before checkout.</p>
        <Button onClick={() => navigate({ to: '/products' })}>Browse Products</Button>
      </div>
    );
  }

  return (
    <div className="container py-8 animate-fade-in">
      <Button variant="ghost" onClick={() => navigate({ to: '/cart' })} className="mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Cart
      </Button>

      <h1 className="text-3xl md:text-4xl font-display font-bold mb-8">Checkout</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Delivery Information</CardTitle>
            </CardHeader>
            <CardContent>
              <OrderForm formData={formData} onChange={setFormData} errors={errors} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payment Method</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <PaymentMethodSelector selectedMethod={paymentMethod} onMethodChange={setPaymentMethod} />
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                {cartItems.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {item.product.name} × {Number(item.quantity)}
                    </span>
                    <span>₹{Number(item.product.price) * Number(item.quantity)}</span>
                  </div>
                ))}
              </div>
              <Separator />
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold">₹{subtotal}</span>
              </div>
              <DeliveryChargeDisplay charge={deliveryCharge} />
              <Separator />
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-primary">₹{total}</span>
              </div>
            </CardContent>
            <CardContent>
              <Button className="w-full" size="lg" onClick={handlePlaceOrder} disabled={isProcessing}>
                {isProcessing ? 'Processing...' : 'Place Order'}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
