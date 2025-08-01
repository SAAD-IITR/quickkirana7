import React from 'react';
import { CheckCircle, Package, Clock, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface OrderTrackingProps {
  orderId: string;
  onBackToHome: () => void;
}

export const OrderTracking: React.FC<OrderTrackingProps> = ({ 
  orderId, 
  onBackToHome 
}) => {
  const orderSteps = [
    { 
      status: 'completed', 
      title: 'Order Confirmed', 
      description: 'Your order has been received',
      time: '10:30 AM' 
    },
    { 
      status: 'completed', 
      title: 'Order Preparing', 
      description: 'Your items are being prepared',
      time: '10:45 AM' 
    },
    { 
      status: 'active', 
      title: 'Out for Delivery', 
      description: 'Your order is on the way',
      time: '11:15 AM' 
    },
    { 
      status: 'pending', 
      title: 'Delivered', 
      description: 'Order will be delivered soon',
      time: 'Expected: 11:45 AM' 
    }
  ];

  return (
    <div className="min-h-screen bg-background animate-fade-in">
      {/* Success Header */}
      <div className="bg-success text-success-foreground p-6 text-center">
        <CheckCircle className="w-16 h-16 mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-2">Order Placed Successfully!</h1>
        <p className="text-success-foreground/90">Order #{orderId}</p>
      </div>

      <div className="p-4 space-y-6">
        {/* Delivery Info */}
        <Card className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Estimated Delivery</h2>
            <Badge variant="outline">30-45 min</Badge>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="font-medium">123 Main Street, Apartment 4B</p>
                <p className="text-sm text-muted-foreground">Noida, 201301</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-muted-foreground" />
              <p>+91 9876543210</p>
            </div>
          </div>
        </Card>

        {/* Order Tracking */}
        <Card className="p-4">
          <h2 className="font-semibold mb-4">Track Your Order</h2>
          
          <div className="space-y-4">
            {orderSteps.map((step, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    step.status === 'completed' 
                      ? 'bg-success text-success-foreground' 
                      : step.status === 'active'
                      ? 'bg-primary text-primary-foreground animate-pulse'
                      : 'bg-muted text-muted-foreground'
                  }`}>
                    {step.status === 'completed' ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <Package className="w-5 h-5" />
                    )}
                  </div>
                  {index < orderSteps.length - 1 && (
                    <div className={`w-0.5 h-8 mt-2 ${
                      step.status === 'completed' ? 'bg-success' : 'bg-muted'
                    }`} />
                  )}
                </div>
                
                <div className="flex-1 pb-8">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className={`font-medium ${
                      step.status === 'active' ? 'text-primary' : ''
                    }`}>
                      {step.title}
                    </h3>
                    <span className="text-sm text-muted-foreground">{step.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Delivery Partner Info */}
        <Card className="p-4">
          <h2 className="font-semibold mb-4">Delivery Partner</h2>
          
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <Package className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="font-medium">Rajesh Kumar</p>
              <p className="text-sm text-muted-foreground">Delivery Partner</p>
            </div>
          </div>
          
          <Button variant="outline" className="w-full">
            <Phone className="w-4 h-4 mr-2" />
            Call Delivery Partner
          </Button>
        </Card>

        {/* Order Details */}
        <Card className="p-4">
          <h2 className="font-semibold mb-4">Order Details</h2>
          
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span>Basmati Rice (5kg) x1</span>
              <span>₹450</span>
            </div>
            <div className="flex justify-between">
              <span>Fresh Milk (1L) x2</span>
              <span>₹120</span>
            </div>
            <div className="flex justify-between">
              <span>Organic Bananas (1kg) x1</span>
              <span>₹80</span>
            </div>
            
            <div className="border-t pt-3 space-y-1">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹650</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery fee</span>
                <span>₹30</span>
              </div>
              <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span>₹680</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button variant="outline" className="w-full">
            Need Help?
          </Button>
          
          <Button 
            className="w-full" 
            onClick={onBackToHome}
          >
            Continue Shopping
          </Button>
        </div>
      </div>
    </div>
  );
};