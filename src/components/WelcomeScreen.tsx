import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { ChevronDown, ShoppingBag, User, MessageCircle } from 'lucide-react';
import shoppingBagIcon from '@/assets/shopping-bag-icon.png';

interface WelcomeScreenProps {
  onUserTypeSelect: (type: 'customer' | 'shopkeeper') => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onUserTypeSelect }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedUserType, setSelectedUserType] = useState<'customer' | 'shopkeeper' | null>(null);

  const handleGetOTP = () => {
    if (phoneNumber && selectedUserType) {
      onUserTypeSelect(selectedUserType);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-background">
      {/* Header */}
      <div className="bg-primary px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={shoppingBagIcon} alt="QuickKirana" className="w-10 h-10" />
          <h1 className="text-2xl font-bold text-primary-foreground">QuickKirana</h1>
        </div>
        <div className="flex items-center gap-2 bg-primary-foreground/10 rounded-md px-3 py-1">
          <span className="text-primary-foreground font-medium">EN</span>
          <ChevronDown className="w-4 h-4 text-primary-foreground" />
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 py-8 max-w-md mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-3">
            Welcome to QuickKirana
          </h2>
          <p className="text-muted-foreground text-lg">
            Fast delivery from your trusted local stores
          </p>
        </div>

        {/* User Type Selection */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <Button
            variant={selectedUserType === 'customer' ? 'hero' : 'outline'}
            onClick={() => setSelectedUserType('customer')}
            className="h-16 flex-col gap-2"
          >
            <User className="w-6 h-6" />
            <span>I am a Customer</span>
          </Button>
          <Button
            variant={selectedUserType === 'shopkeeper' ? 'hero' : 'outline'}
            onClick={() => setSelectedUserType('shopkeeper')}
            className="h-16 flex-col gap-2"
          >
            <ShoppingBag className="w-6 h-6" />
            <span>I am a Shopkeeper</span>
          </Button>
        </div>

        {/* Grocery Illustration */}
        <div className="text-center mb-8">
          <div className="w-32 h-32 mx-auto bg-gradient-to-br from-primary/10 to-accent/20 rounded-full flex items-center justify-center mb-4">
            <ShoppingBag className="w-16 h-16 text-primary" />
          </div>
          <p className="text-muted-foreground">
            Get groceries delivered from trusted local kiranas
          </p>
        </div>

        {/* Phone Input */}
        <Card className="p-6 mb-6 shadow-soft">
          <div className="mb-4">
            <label className="block text-sm font-medium text-foreground mb-2">
              Phone Number
            </label>
            <div className="flex">
              <div className="bg-muted border border-r-0 border-input rounded-l-md px-3 py-2 text-muted-foreground">
                +91
              </div>
              <Input
                type="tel"
                placeholder="Enter your phone number"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="rounded-l-none"
              />
            </div>
          </div>

          <Button 
            variant="hero" 
            className="w-full mb-4" 
            size="lg"
            onClick={handleGetOTP}
            disabled={!phoneNumber || !selectedUserType}
          >
            Get OTP
          </Button>

          <Button variant="whatsapp" className="w-full gap-2" size="lg">
            <MessageCircle className="w-5 h-5" />
            Login with WhatsApp
          </Button>
        </Card>

        {/* Terms */}
        <p className="text-center text-sm text-muted-foreground">
          By continuing, you agree to our{' '}
          <span className="text-primary font-medium">Terms & Privacy Policy</span>
        </p>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            © 2025 QuickKirana. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};