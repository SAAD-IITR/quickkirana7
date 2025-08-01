import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Heart, 
  Star, 
  Clock, 
  MapPin, 
  Grid3X3, 
  List,
  ShoppingBasket,
  Eye
} from 'lucide-react';
import { Store } from '@/lib/supabase';

// Import store SVG images
import groceryStoreIcon from '@/assets/images/grocery-store.svg';
import vegetableStoreIcon from '@/assets/images/vegetable-store.svg';
import dairyStoreIcon from '@/assets/images/dairy-store.svg';
import bakeryStoreIcon from '@/assets/images/bakery-store.svg';
import generalStoreIcon from '@/assets/images/general-store.svg';

// Extended Store type with additional properties for UI
interface ExtendedStore extends Store {
  storeType?: 'grocery' | 'vegetable' | 'dairy' | 'bakery' | 'general';
  storeIcon?: string;
}

interface FavoriteKiranaComponentProps {
  onStoreClick?: (store: Store) => void;
  className?: string;
}

export const FavoriteKiranaComponent: React.FC<FavoriteKiranaComponentProps> = ({
  onStoreClick,
  className = ""
}) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [favoriteStores, setFavoriteStores] = useState<Set<string>>(new Set());
  const [stores] = useState<ExtendedStore[]>([
    {
      id: '1',
      name: 'Sharma Grocery',
      description: 'Your trusted neighborhood store with fresh groceries',
      rating: 4.8,
      delivery_time: '25 min',
      delivery_fee: 20,
      address: 'Sector 18, Noida',
      phone: '+91 9876543210',
      image_url: '/placeholder.svg',
      is_active: true,
      created_at: new Date().toISOString(),
      storeType: 'grocery',
      storeIcon: groceryStoreIcon
    },
    {
      id: '2',
      name: 'Fresh Basket',
      description: 'Premium fruits and vegetables delivered fresh',
      rating: 4.6,
      delivery_time: '15 min',
      delivery_fee: 0,
      address: 'Sector 15, Noida',
      phone: '+91 9876543211',
      storeType: 'vegetable',
      storeIcon: vegetableStoreIcon,
      image_url: '/placeholder.svg',
      is_active: true,
      created_at: new Date().toISOString()
    },
    {
      id: '3',
      name: 'Gupta Store',
      description: 'Complete family store for all your daily needs',
      rating: 4.7,
      delivery_time: '35 min',
      delivery_fee: 30,
      address: 'Sector 22, Noida',
      phone: '+91 9876543212',
      image_url: '/placeholder.svg',
      is_active: true,
      created_at: new Date().toISOString()
    },
    {
      id: '4',
      name: 'Modern Kirana',
      description: 'Digital-first store with quick deliveries',
      rating: 4.5,
      delivery_time: '20 min',
      delivery_fee: 15,
      address: 'Sector 12, Noida',
      phone: '+91 9876543213',
      image_url: '/placeholder.svg',
      is_active: true,
      created_at: new Date().toISOString()
    },
    {
      id: '7',
      name: 'Organic Harvest',
      description: 'Certified organic fruits, vegetables and groceries',
      rating: 4.9,
      delivery_time: '35 min',
      delivery_fee: 40,
      address: 'Sector 30, Noida',
      phone: '+91 9876543216',
      image_url: '/placeholder.svg',
      is_active: true,
      created_at: new Date().toISOString(),
      storeType: 'vegetable',
      storeIcon: vegetableStoreIcon
    },
    {
      id: '8',
      name: 'Spice World',
      description: 'Premium quality spices and masalas',
      rating: 4.7,
      delivery_time: '20 min',
      delivery_fee: 15,
      address: 'Sector 12, Noida',
      phone: '+91 9876543217',
      image_url: '/placeholder.svg',
      is_active: true,
      created_at: new Date().toISOString(),
      storeType: 'grocery',
      storeIcon: groceryStoreIcon
    }
  ]);

  useEffect(() => {
    // Load favorite stores from localStorage
    const saved = localStorage.getItem('favoriteStores');
    if (saved) {
      setFavoriteStores(new Set(JSON.parse(saved)));
    }
  }, []);

  const toggleFavorite = (storeId: string) => {
    const newFavorites = new Set(favoriteStores);
    if (newFavorites.has(storeId)) {
      newFavorites.delete(storeId);
    } else {
      newFavorites.add(storeId);
    }
    setFavoriteStores(newFavorites);
    localStorage.setItem('favoriteStores', JSON.stringify(Array.from(newFavorites)));
  };

  const favoriteStoresList = stores.filter(store => favoriteStores.has(store.id));
  const displayStores = favoriteStoresList.length > 0 ? favoriteStoresList : stores.slice(0, 3);

  const StoreCard: React.FC<{ store: ExtendedStore; isFavorite: boolean }> = ({ store, isFavorite }) => (
    <Card className="p-4 shadow-soft hover:shadow-medium transition-all duration-300 group">
      <div className={`flex ${viewMode === 'grid' ? 'flex-col' : 'flex-row'} gap-3`}>
        <div className={`${viewMode === 'grid' ? 'w-full h-32' : 'w-16 h-16'} bg-muted rounded-lg flex items-center justify-center flex-shrink-0`}>
          {store.storeIcon ? (
            <img 
              src={store.storeIcon} 
              alt={store.name} 
              className={`${viewMode === 'grid' ? 'w-24 h-24' : 'w-14 h-14'} object-contain`} 
            />
          ) : (
            <ShoppingBasket className={`${viewMode === 'grid' ? 'w-12 h-12' : 'w-8 h-8'} text-muted-foreground`} />
          )}
        </div>
        
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <h3 className={`font-medium ${viewMode === 'grid' ? 'text-center' : ''} mb-1`}>
                {store.name}
              </h3>
              <div className={`flex items-center gap-2 ${viewMode === 'grid' ? 'justify-center' : ''} mb-1`}>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{store.rating}</span>
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>{store.delivery_time}</span>
                </div>
              </div>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(store.id);
              }}
              className="p-2 h-8 w-8 hover:bg-red-50"
            >
              <Heart 
                className={`w-4 h-4 transition-colors ${
                  isFavorite 
                    ? 'fill-red-500 text-red-500' 
                    : 'text-muted-foreground hover:text-red-500'
                }`} 
              />
            </Button>
          </div>

          {viewMode === 'list' && (
            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
              {store.description}
            </p>
          )}

          <div className={`flex items-center ${viewMode === 'grid' ? 'justify-center' : 'justify-between'} gap-2`}>
            {viewMode === 'list' && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="w-3 h-3" />
                <span className="truncate max-w-24">{store.address}</span>
              </div>
            )}
            
            <div className={`flex items-center gap-2 ${viewMode === 'grid' ? 'w-full' : ''}`}>
              <span className="text-sm text-muted-foreground">
                {store.delivery_fee === 0 ? 'Free delivery' : `₹${store.delivery_fee} delivery`}
              </span>
              <Button 
                variant="success" 
                size="sm"
                onClick={() => onStoreClick?.(store)}
                className={`${viewMode === 'grid' ? 'w-full' : ''} group-hover:scale-105 transition-transform`}
              >
                <Eye className="w-3 h-3 mr-1" />
                {viewMode === 'grid' ? 'Shop Now' : 'Shop'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );

  return (
    <div className={`p-4 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold">
            {favoriteStoresList.length > 0 ? 'Your Favorite Stores' : 'Discover Local Stores'}
          </h2>
          {favoriteStoresList.length > 0 && (
            <p className="text-sm text-muted-foreground">
              {favoriteStoresList.length} favorite store{favoriteStoresList.length > 1 ? 's' : ''}
            </p>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('list')}
            className="p-2 h-8 w-8"
          >
            <List className="w-4 h-4" />
          </Button>
          <Button
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('grid')}
            className="p-2 h-8 w-8"
          >
            <Grid3X3 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {favoriteStoresList.length === 0 && (
        <Card className="p-4 mb-4 bg-gradient-to-r from-primary/10 to-accent/20 border-primary/20">
          <div className="text-center">
            <Heart className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground mb-2">
              No favorite stores yet. Tap the heart icon to save your favorite stores!
            </p>
          </div>
        </Card>
      )}

      <div className={`${
        viewMode === 'grid' 
          ? 'grid grid-cols-2 gap-3' 
          : 'space-y-3'
      }`}>
        {displayStores.map((store) => (
          <StoreCard 
            key={store.id} 
            store={store} 
            isFavorite={favoriteStores.has(store.id)}
          />
        ))}
      </div>

      {favoriteStoresList.length > 0 && (
        <div className="mt-4 text-center">
          <Button variant="link" className="text-primary">
            View All Stores
          </Button>
        </div>
      )}
    </div>
  );
};