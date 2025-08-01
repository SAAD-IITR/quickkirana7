import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CartDrawer } from './CartDrawer';
import { SearchBarComponent } from './SearchBarComponent';
import { ReorderButtonComponent } from './ReorderButtonComponent';
import { OffersCarouselComponent } from './OffersCarouselComponent';
import { FavoriteKiranaComponent } from './FavoriteKiranaComponent';
import { NearbyStoresComponent } from './NearbyStoresComponent';
import { 
  MapPin, 
  ChevronDown,
  ShoppingBasket,
  Milk,
  Apple,
  Coffee,
  Sparkles,
  IceCream2,
  MoreHorizontal
} from 'lucide-react';
import { Store } from '@/lib/supabase';

// Import category SVG images
import groceryCategoryIcon from '@/assets/images/grocery-category.svg';
import dairyCategoryIcon from '@/assets/images/dairy-category.svg';
import fruitsCategoryIcon from '@/assets/images/fruits-category.svg';
import vegetablesCategoryIcon from '@/assets/images/vegetables-category.svg';
import snacksCategoryIcon from '@/assets/images/snacks-category.svg';
import beveragesCategoryIcon from '@/assets/images/beverages-category.svg';

interface MainDashboardProps {
  userType: 'customer' | 'shopkeeper';
  onStoreClick: (store: Store) => void;
  onCartClick: () => void;
}

export const MainDashboard: React.FC<MainDashboardProps> = ({ 
  userType, 
  onStoreClick,
  onCartClick 
}) => {

  const categories = [
    { name: 'Grocery', icon: ShoppingBasket, color: 'bg-yellow-100 text-yellow-700', image: groceryCategoryIcon },
    { name: 'Dairy', icon: Milk, color: 'bg-blue-100 text-blue-700', image: dairyCategoryIcon },
    { name: 'Fruits', icon: Apple, color: 'bg-green-100 text-green-700', image: fruitsCategoryIcon },
    { name: 'Vegetables', icon: Apple, color: 'bg-green-100 text-green-700', image: vegetablesCategoryIcon },
    { name: 'Snacks', icon: Coffee, color: 'bg-red-100 text-red-700', image: snacksCategoryIcon },
    { name: 'Beverages', icon: Coffee, color: 'bg-purple-100 text-purple-700', image: beveragesCategoryIcon },
    { name: 'Household', icon: Sparkles, color: 'bg-teal-100 text-teal-700' },
    { name: 'Frozen', icon: IceCream2, color: 'bg-pink-100 text-pink-700' },
    { name: 'More', icon: MoreHorizontal, color: 'bg-gray-100 text-gray-700' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            <span className="font-medium">Sector 18, Noida</span>
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm">EN / हिंदी</span>
            <CartDrawer onCheckout={onCartClick} />
          </div>
        </div>

        {/* Search Bar */}
        <SearchBarComponent
          placeholder="Search Atta, Oil, Rice..."
          onSearch={(query) => console.log('Search:', query)}
        />
      </div>

      {/* Quick Actions */}
      <div className="px-4 py-4">
        <div className="grid grid-cols-2 gap-3 mb-6">
          <ReorderButtonComponent
            onReorder={(items) => console.log('Reorder items:', items)}
            onViewHistory={() => console.log('View order history')}
          />

          <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <div className="flex items-center gap-2 mb-2">
              <Coffee className="w-5 h-5 text-purple-700" />
              <span className="text-sm font-medium text-purple-900">Urgent</span>
            </div>
            <p className="text-xs text-purple-700 mb-3">Express delivery</p>
            <Button size="sm" variant="outline" className="w-full border-purple-200 text-purple-700">
              Order Now
            </Button>
          </Card>
        </div>
      </div>

      {/* Offers Carousel */}
      <OffersCarouselComponent
        onOfferClick={(offer) => console.log('Offer clicked:', offer)}
      />

      {/* Favorite Kirana Stores */}
      <FavoriteKiranaComponent
        onStoreClick={onStoreClick}
      />

      {/* Nearby Stores */}
      <div className="px-4">
        <NearbyStoresComponent
          onStoreClick={onStoreClick}
        />
      </div>

      {/* Categories */}
      <div className="px-4">
        <h2 className="text-lg font-semibold mb-4">Shop by Category</h2>
        <div className="grid grid-cols-4 gap-4 mb-6">
          {categories.map((category) => (
            <div key={category.name} className="flex flex-col items-center">
              <div className={`w-16 h-16 rounded-full ${category.color} flex items-center justify-center mb-2`}>
                {category.image ? (
                  <img src={category.image} alt={category.name} className="w-10 h-10" />
                ) : (
                  <category.icon className="w-8 h-8" />
                )}
              </div>
              <span className="text-xs font-medium text-center">{category.name}</span>
            </div>
          ))}
        </div>
      </div>


    </div>
  );
};