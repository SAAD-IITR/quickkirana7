import React, { useState } from 'react';
import { WelcomeScreen } from '@/components/WelcomeScreen';
import { MainDashboard } from '@/components/MainDashboard';
import { ShopkeeperDashboard } from '@/components/ShopkeeperDashboard';
import { StoreDetailNew as StoreDetail } from '@/components/StoreDetailNew';
import { CheckoutScreen } from '@/components/CheckoutScreen';
import { OrderTracking } from '@/components/OrderTracking';
import { Store, Product } from '@/lib/supabase';

type AppState = 'welcome' | 'dashboard' | 'store' | 'checkout' | 'tracking';

const Index = () => {
  const [userType, setUserType] = useState<'customer' | 'shopkeeper' | null>(null);
  const [currentState, setCurrentState] = useState<AppState>('welcome');
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [currentOrderId, setCurrentOrderId] = useState<string>('');

  const handleUserTypeSelect = (type: 'customer' | 'shopkeeper') => {
    setUserType(type);
    setCurrentState('dashboard');
  };

  const handleStoreClick = (store: Store) => {
    setSelectedStore(store);
    setCurrentState('store');
  };

  const handleBackToDashboard = () => {
    setCurrentState('dashboard');
    setSelectedStore(null);
  };

  const handleProductClick = (product: Product) => {
    // Product click is handled by ProductCard component for adding to cart
  };

  const handleCartCheckout = () => {
    setCurrentState('checkout');
  };

  const handleOrderComplete = (orderId: string) => {
    setCurrentOrderId(orderId);
    setCurrentState('tracking');
  };

  const handleBackToHome = () => {
    setCurrentState('dashboard');
    setCurrentOrderId('');
  };

  if (currentState === 'welcome') {
    return <WelcomeScreen onUserTypeSelect={handleUserTypeSelect} />;
  }

  if (currentState === 'dashboard' && userType) {
    if (userType === 'shopkeeper') {
      return (
        <ShopkeeperDashboard 
          onSettingsClick={() => console.log('Settings clicked')}
          onOrderClick={(orderId) => console.log('Order clicked:', orderId)}
        />
      );
    }
    
    return (
      <MainDashboard 
        userType={userType} 
        onStoreClick={handleStoreClick}
        onCartClick={handleCartCheckout}
      />
    );
  }

  if (currentState === 'store' && selectedStore) {
    return (
      <StoreDetail 
        store={selectedStore}
        onBack={handleBackToDashboard}
        onProductClick={handleProductClick}
        onCartClick={handleCartCheckout}
      />
    );
  }

  if (currentState === 'checkout') {
    return (
      <CheckoutScreen 
        onBack={handleBackToDashboard}
        onOrderComplete={handleOrderComplete}
      />
    );
  }

  if (currentState === 'tracking' && currentOrderId) {
    return (
      <OrderTracking 
        orderId={currentOrderId}
        onBackToHome={handleBackToHome}
      />
    );
  }

  return <WelcomeScreen onUserTypeSelect={handleUserTypeSelect} />;
};

export default Index;
