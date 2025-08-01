import React, { useState } from 'react';
import { ArrowLeft, MapPin, Clock, CreditCard, Wallet, Banknote, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/hooks/use-toast';

interface CheckoutScreenProps {
  onBack: () => void;
  onOrderComplete: (orderId: string) => void;
}

export const CheckoutScreen: React.FC<CheckoutScreenProps> = ({ 
  onBack, 
  onOrderComplete 
}) => {
  const { state, dispatch } = useCart();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [deliverySlot, setDeliverySlot] = useState('');
  const [address, setAddress] = useState({
    line1: '123 Main Street',
    line2: 'Apartment 4B',
    city: 'Noida',
    pincode: '201301',
    phone: '+91 9876543210'
  });

  const deliverySlots = [
    { id: '1', time: '11:00 AM - 1:00 PM', available: true },
    { id: '2', time: '1:00 PM - 3:00 PM', available: true },
    { id: '3', time: '3:00 PM - 5:00 PM', available: false },
    { id: '4', time: '5:00 PM - 7:00 PM', available: true },
    { id: '5', time: '7:00 PM - 9:00 PM', available: true },
  ];

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    
    // Simulate order processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const orderId = 'QK' + Date.now().toString().slice(-6);
    
    toast({
      title: "Order placed successfully!",
      description: `Your order #${orderId} has been confirmed.`,
    });
    
    dispatch({ type: 'CLEAR_CART' });
    onOrderComplete(orderId);
    setIsProcessing(false);
  };

  if (isProcessing) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center max-w-sm w-full mx-4">
          <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold mb-2">Processing your order...</h3>
          <p className="text-muted-foreground">This will just take a moment</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background animate-fade-in">
      {/* Header */}
      <div className="bg-card border-b px-4 py-3">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg font-semibold">Checkout</h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Delivery Address */}
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="w-5 h-5 text-primary" />
            <h2 className="font-semibold">Delivery Address</h2>
          </div>
          
          <div className="space-y-3">
            <div>
              <Label htmlFor="line1">Address Line 1</Label>
              <Input
                id="line1"
                value={address.line1}
                onChange={(e) => setAddress(prev => ({ ...prev, line1: e.target.value }))}
                placeholder="Enter your address"
              />
            </div>
            
            <div>
              <Label htmlFor="line2">Address Line 2 (Optional)</Label>
              <Input
                id="line2"
                value={address.line2}
                onChange={(e) => setAddress(prev => ({ ...prev, line2: e.target.value }))}
                placeholder="Apartment, suite, etc."
              />
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  value={address.city}
                  onChange={(e) => setAddress(prev => ({ ...prev, city: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="pincode">Pincode</Label>
                <Input
                  id="pincode"
                  value={address.pincode}
                  onChange={(e) => setAddress(prev => ({ ...prev, pincode: e.target.value }))}
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                value={address.phone}
                onChange={(e) => setAddress(prev => ({ ...prev, phone: e.target.value }))}
                placeholder="+91 Your phone number"
              />
            </div>
          </div>
        </Card>

        {/* Delivery Time */}
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-primary" />
            <h2 className="font-semibold">Delivery Time</h2>
          </div>
          
          <RadioGroup value={deliverySlot} onValueChange={setDeliverySlot}>
            <div className="space-y-2">
              {deliverySlots.map((slot) => (
                <div key={slot.id} className="flex items-center space-x-2">
                  <RadioGroupItem 
                    value={slot.id} 
                    id={slot.id}
                    disabled={!slot.available}
                  />
                  <Label 
                    htmlFor={slot.id} 
                    className={`flex-1 ${!slot.available ? 'text-muted-foreground line-through' : ''}`}
                  >
                    {slot.time} {!slot.available && '(Not Available)'}
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
        </Card>

        {/* Payment Method */}
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-4">
            <CreditCard className="w-5 h-5 text-primary" />
            <h2 className="font-semibold">Payment Method</h2>
          </div>
          
          <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="upi" id="upi" />
                <Label htmlFor="upi" className="flex items-center gap-2 flex-1">
                  <Wallet className="w-4 h-4" />
                  UPI Payment
                </Label>
              </div>
              
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="card" id="card" />
                <Label htmlFor="card" className="flex items-center gap-2 flex-1">
                  <CreditCard className="w-4 h-4" />
                  Credit/Debit Card
                </Label>
              </div>
              
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="cod" id="cod" />
                <Label htmlFor="cod" className="flex items-center gap-2 flex-1">
                  <Banknote className="w-4 h-4" />
                  Cash on Delivery
                </Label>
              </div>
            </div>
          </RadioGroup>
        </Card>

        {/* Order Summary */}
        <Card className="p-4">
          <h2 className="font-semibold mb-4">Order Summary</h2>
          
          <div className="space-y-3">
            {state.items.map((item) => (
              <div key={item.product.id} className="flex justify-between text-sm">
                <span>{item.product.name} x{item.quantity}</span>
                <span>₹{item.product.price * item.quantity}</span>
              </div>
            ))}
            
            <Separator />
            
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span>₹{state.totalAmount}</span>
            </div>
            
            <div className="flex justify-between text-sm">
              <span>Delivery fee</span>
              <span>₹30</span>
            </div>
            
            <div className="flex justify-between text-sm text-green-600">
              <span>Discount</span>
              <span>-₹0</span>
            </div>
            
            <Separator />
            
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span>₹{state.totalAmount + 30}</span>
            </div>
          </div>
        </Card>

        {/* Place Order Button */}
        <Button 
          className="w-full" 
          size="lg"
          onClick={handlePlaceOrder}
          disabled={!deliverySlot || state.totalItems === 0}
        >
          Place Order - ₹{state.totalAmount + 30}
        </Button>
      </div>
    </div>
  );
};