import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { StoreHeaderComponent } from './StoreHeaderComponent';
import { ProductListComponent } from './ProductListComponent';
import { ReviewsComponent } from './ReviewsComponent';
import { CartDrawer } from './CartDrawer';
import { 
  ShoppingBasket,
  MessageSquare,
  Star
} from 'lucide-react';
import { Product, Store } from '@/lib/supabase';
import { useCart } from '@/contexts/CartContext';

interface StoreDetailProps {
  store: Store;
  onBack: () => void;
  onProductClick: (product: Product) => void;
  onCartClick?: () => void;
}

export const StoreDetailNew: React.FC<StoreDetailProps> = ({ 
  store, 
  onBack, 
  onProductClick,
  onCartClick
}) => {
  const [activeTab, setActiveTab] = useState<'products' | 'reviews'>('products');
  const { dispatch } = useCart();

  const handleAddToCart = (product: Product, quantity: number) => {
    dispatch({
      type: 'ADD_ITEM',
      payload: { product, quantity }
    });
  };

  const handleToggleFavorite = (storeId: string) => {
    console.log(`Toggled favorite for store: ${storeId}`);
    // Here you would integrate with your favorites management
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Store Header */}
      <div className="sticky top-0 z-10">
        <StoreHeaderComponent
          store={store}
          onBack={onBack}
          onToggleFavorite={handleToggleFavorite}
          isFavorite={false} // This would come from your favorites state
        />
        
        {/* Floating Cart Button */}
        <div className="absolute top-4 right-4">
          <CartDrawer onCheckout={onCartClick || (() => console.log('Checkout clicked'))} />
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-card border-b">
        <div className="flex">
          <Button
            variant={activeTab === 'products' ? 'default' : 'ghost'}
            className="flex-1 rounded-none border-b-2 border-transparent data-[state=active]:border-primary"
            onClick={() => setActiveTab('products')}
          >
            <ShoppingBasket className="w-4 h-4 mr-2" />
            Products
          </Button>
          <Button
            variant={activeTab === 'reviews' ? 'default' : 'ghost'}
            className="flex-1 rounded-none border-b-2 border-transparent data-[state=active]:border-primary"
            onClick={() => setActiveTab('reviews')}
          >
            <MessageSquare className="w-4 h-4 mr-2" />
            Reviews
          </Button>
        </div>
      </div>

      {/* Tab Content */}
      <div className="min-h-[60vh]">
        {activeTab === 'products' && (
          <ProductListComponent
            storeId={store.id}
            onProductClick={onProductClick}
            onAddToCart={handleAddToCart}
          />
        )}

        {activeTab === 'reviews' && (
          <div className="p-4">
            <ReviewsComponent
              storeId={store.id}
              onSubmitReview={(review) => console.log('New review:', review)}
            />
          </div>
        )}
      </div>
    </div>
  );
};