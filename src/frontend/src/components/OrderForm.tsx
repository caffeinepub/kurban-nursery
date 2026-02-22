import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export interface OrderFormData {
  customerName: string;
  mobile: string;
  address: string;
  landmark: string;
  pin: string;
}

interface OrderFormProps {
  formData: OrderFormData;
  onChange: (data: OrderFormData) => void;
  errors?: Partial<Record<keyof OrderFormData, string>>;
}

export default function OrderForm({ formData, onChange, errors = {} }: OrderFormProps) {
  const handleChange = (field: keyof OrderFormData, value: string) => {
    onChange({ ...formData, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="customerName">Full Name *</Label>
        <Input
          id="customerName"
          value={formData.customerName}
          onChange={(e) => handleChange('customerName', e.target.value)}
          placeholder="Enter your full name"
          className={errors.customerName ? 'border-destructive' : ''}
        />
        {errors.customerName && <p className="text-sm text-destructive mt-1">{errors.customerName}</p>}
      </div>

      <div>
        <Label htmlFor="mobile">Mobile Number *</Label>
        <Input
          id="mobile"
          type="tel"
          value={formData.mobile}
          onChange={(e) => handleChange('mobile', e.target.value)}
          placeholder="10-digit mobile number"
          maxLength={10}
          className={errors.mobile ? 'border-destructive' : ''}
        />
        {errors.mobile && <p className="text-sm text-destructive mt-1">{errors.mobile}</p>}
      </div>

      <div>
        <Label htmlFor="address">Delivery Address *</Label>
        <Textarea
          id="address"
          value={formData.address}
          onChange={(e) => handleChange('address', e.target.value)}
          placeholder="Enter your complete delivery address"
          rows={3}
          className={errors.address ? 'border-destructive' : ''}
        />
        {errors.address && <p className="text-sm text-destructive mt-1">{errors.address}</p>}
      </div>

      <div>
        <Label htmlFor="landmark">Landmark *</Label>
        <Input
          id="landmark"
          value={formData.landmark}
          onChange={(e) => handleChange('landmark', e.target.value)}
          placeholder="Ghar ke paas ki mashhoor jagah"
          className={errors.landmark ? 'border-destructive' : ''}
        />
        {errors.landmark && <p className="text-sm text-destructive mt-1">{errors.landmark}</p>}
      </div>

      <div>
        <Label htmlFor="pin">Pin Code *</Label>
        <Input
          id="pin"
          type="text"
          value={formData.pin}
          onChange={(e) => handleChange('pin', e.target.value)}
          placeholder="6-digit pin code"
          maxLength={6}
          className={errors.pin ? 'border-destructive' : ''}
        />
        {errors.pin && <p className="text-sm text-destructive mt-1">{errors.pin}</p>}
      </div>
    </div>
  );
}
