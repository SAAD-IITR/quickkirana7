import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Filter, 
  SlidersHorizontal, 
  MapPin, 
  Star, 
  Clock, 
  ChevronDown,
  Map,
  List as ListIcon,
  ShoppingBasket,
  Truck,
  Zap
} from 'lucide-react';
import { Store } from '@/lib/supabase';

// Import store SVG images
import groceryStoreIcon from '@/assets/images/grocery-store.svg';
import vegetableStoreIcon from '@/assets/images/vegetable-store.svg';
import dairyStoreIcon from '@/assets/images/dairy-store.svg';
import bakeryStoreIcon from '@/assets/images/bakery-store.svg';
import generalStoreIcon from '@/assets/images/general-store.svg';

interface NearbyStoresComponentProps {
  onStoreClick?: (store: Store) => void;
  className?: string;
}

type SortOption = 'distance' | 'rating' | 'delivery_time' | 'delivery_fee';
type ViewMode = 'list' | 'map';

// Extended Store type with additional properties for UI
interface ExtendedStore extends Store {
  storeType?: 'grocery' | 'vegetable' | 'dairy' | 'bakery' | 'general';
  storeIcon?: string;
}

const mockStores: ExtendedStore[] = [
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
    image_url: '/placeholder.svg',
    is_active: true,
    created_at: new Date().toISOString(),
    storeType: 'vegetable',
    storeIcon: vegetableStoreIcon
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
    created_at: new Date().toISOString(),
    storeType: 'general',
    storeIcon: generalStoreIcon
  },
  {
    id: '4',
    name: 'Quick Mart',
    description: 'Express grocery delivery in under 20 minutes',
    rating: 4.4,
    delivery_time: '12 min',
    delivery_fee: 25,
    address: 'Sector 10, Noida',
    phone: '+91 9876543213',
    image_url: '/placeholder.svg',
    is_active: true,
    created_at: new Date().toISOString(),
    storeType: 'grocery',
    storeIcon: groceryStoreIcon
  },
  {
    id: '5',
    name: 'Dairy Fresh',
    description: 'Fresh dairy products delivered to your doorstep',
    rating: 4.2,
    delivery_time: '40 min',
    delivery_fee: 15,
    address: 'Sector 25, Noida',
    phone: '+91 9876543214',
    image_url: '/placeholder.svg',
    is_active: true,
    created_at: new Date().toISOString(),
    storeType: 'dairy',
    storeIcon: dairyStoreIcon
  },
  {
    id: '6',
    name: 'Fresh Bakery',
    description: 'Freshly baked breads, cakes and pastries',
    rating: 4.5,
    delivery_time: '30 min',
    delivery_fee: 25,
    address: 'Sector 20, Noida',
    phone: '+91 9876543215',
    image_url: '/placeholder.svg',
    is_active: true,
    created_at: new Date().toISOString(),
    storeType: 'bakery',
    storeIcon: bakeryStoreIcon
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
  },
  {
    id: '9',
    name: 'Sweet Delights',
    description: 'Traditional Indian sweets and snacks',
    rating: 4.6,
    delivery_time: '25 min',
    delivery_fee: 20,
    address: 'Sector 16, Noida',
    phone: '+91 9876543218',
    image_url: '/placeholder.svg',
    is_active: true,
    created_at: new Date().toISOString(),
    storeType: 'bakery',
    storeIcon: bakeryStoreIcon
  },
  {
    id: '10',
    name: 'Health First',
    description: 'Health foods, supplements and organic products',
    rating: 4.5,
    delivery_time: '30 min',
    delivery_fee: 35,
    address: 'Sector 26, Noida',
    phone: '+91 9876543219',
    image_url: '/placeholder.svg',
    is_active: true,
    created_at: new Date().toISOString(),
    storeType: 'grocery',
    storeIcon: groceryStoreIcon
  }
];

export const NearbyStoresComponent: React.FC<NearbyStoresComponentProps> = ({
  onStoreClick,
  className = ""
}) => {
  const [stores, setStores] = useState<ExtendedStore[]>(mockStores);
  const [filteredStores, setFilteredStores] = useState<ExtendedStore[]>(mockStores);
  const [sortBy, setSortBy] = useState<SortOption>('distance');
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    freeDelivery: false,
    fastDelivery: false, // < 20 min
    highRating: false, // > 4.5
    lowFee: false // < 25
  });

  // Mock distance data (in real app, would calculate from user location)
  const storeDistances: { [key: string]: number } = {
    '1': 1.2, // km
    '2': 0.8,
    '3': 2.1,
    '4': 0.5,
    '5': 3.2,
    '6': 1.7,
    '7': 2.5,
    '8': 0.9,
    '9': 1.4,
    '10': 2.8
  };

  useEffect(() => {
    let filtered = [...stores];

    // Apply filters
    if (filters.freeDelivery) {
      filtered = filtered.filter(store => store.delivery_fee === 0);
    }
    if (filters.fastDelivery) {
      filtered = filtered.filter(store => parseInt(store.delivery_time) <= 20);
    }
    if (filters.highRating) {
      filtered = filtered.filter(store => store.rating > 4.5);
    }
    if (filters.lowFee) {
      filtered = filtered.filter(store => store.delivery_fee < 25);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'distance':
          return storeDistances[a.id] - storeDistances[b.id];
        case 'rating':
          return b.rating - a.rating;
        case 'delivery_time':
          return parseInt(a.delivery_time) - parseInt(b.delivery_time);
        case 'delivery_fee':
          return a.delivery_fee - b.delivery_fee;
        default:
          return 0;
      }
    });

    setFilteredStores(filtered);
  }, [stores, sortBy, filters]);

  const toggleFilter = (filterKey: keyof typeof filters) => {
    setFilters(prev => ({
      ...prev,
      [filterKey]: !prev[filterKey]
    }));
  };

  const getActiveFiltersCount = () => {
    return Object.values(filters).filter(Boolean).length;
  };

  const clearAllFilters = () => {
    setFilters({
      freeDelivery: false,
      fastDelivery: false,
      highRating: false,
      lowFee: false
    });
  };

  const StoreCard: React.FC<{ store: ExtendedStore; distance: number }> = ({ store, distance }) => (
    <Card 
      className="p-4 shadow-soft hover:shadow-medium transition-all duration-300 cursor-pointer group"
      onClick={() => onStoreClick?.(store)}
    >
      <div className="flex gap-3">
        <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
          {store.storeIcon ? (
            <img src={store.storeIcon} alt={store.name} className="w-14 h-14 object-contain" />
          ) : (
            <ShoppingBasket className="w-8 h-8 text-muted-foreground" />
          )}
        </div>
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-medium group-hover:text-primary transition-colors">
              {store.name}
            </h3>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{store.rating}</span>
            </div>
          </div>
          
          <p className="text-sm text-muted-foreground mb-2 line-clamp-1">
            {store.description}
          </p>
          
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
            <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              <span>{distance}km away</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{store.delivery_time}</span>
            </div>
            <div className="flex items-center gap-1">
              <Truck className="w-3 h-3" />
              <span>
                {store.delivery_fee === 0 ? 'Free' : `₹${store.delivery_fee}`}
              </span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex gap-1">
              {store.delivery_fee === 0 && (
                <Badge variant="outline" className="text-green-600 border-green-200">
                  Free Delivery
                </Badge>
              )}
              {parseInt(store.delivery_time) <= 20 && (
                <Badge variant="outline" className="text-blue-600 border-blue-200">
                  <Zap className="w-3 h-3 mr-1" />
                  Fast
                </Badge>
              )}
            </div>
            <Button 
              variant="success" 
              size="sm"
              className="group-hover:scale-105 transition-transform"
            >
              Shop Now
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );

  const MapView: React.FC = () => (
    <Card className="p-4 h-64 bg-gradient-to-br from-blue-50 to-green-50">
      <div className="h-full flex items-center justify-center flex-col">
        <Map className="w-12 h-12 text-muted-foreground mb-2" />
        <p className="text-muted-foreground text-center">
          Interactive map view with store locations
        </p>
        <p className="text-sm text-muted-foreground text-center mt-1">
          {filteredStores.length} stores near you
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {filteredStores.slice(0, 3).map((store) => (
            <Badge key={store.id} variant="secondary" className="text-xs">
              {store.name} - {storeDistances[store.id]}km
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );

  return (
    <div className={`${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold">Nearby Kirana Stores</h2>
          <p className="text-sm text-muted-foreground">
            {filteredStores.length} stores available
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('list')}
            className="p-2 h-8 w-8"
          >
            <ListIcon className="w-4 h-4" />
          </Button>
          <Button
            variant={viewMode === 'map' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('map')}
            className="p-2 h-8 w-8"
          >
            <Map className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Filters and Sort */}
      <div className="flex items-center gap-2 mb-4">
        <Button
          variant={showFilters ? "default" : "outline"}
          size="sm"
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2"
        >
          <Filter className="w-4 h-4" />
          Filters
          {getActiveFiltersCount() > 0 && (
            <Badge variant="secondary" className="ml-1 h-5 w-5 p-0 flex items-center justify-center">
              {getActiveFiltersCount()}
            </Badge>
          )}
        </Button>

        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="text-sm border rounded px-2 py-1"
          >
            <option value="distance">Distance</option>
            <option value="rating">Rating</option>
            <option value="delivery_time">Delivery Time</option>
            <option value="delivery_fee">Delivery Fee</option>
          </select>
        </div>
      </div>

      {/* Filter Options */}
      {showFilters && (
        <Card className="p-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium">Filter Options</h3>
            {getActiveFiltersCount() > 0 && (
              <Button
                variant="link"
                size="sm"
                onClick={clearAllFilters}
                className="h-auto p-0 text-xs"
              >
                Clear All
              </Button>
            )}
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant={filters.freeDelivery ? "default" : "outline"}
              size="sm"
              onClick={() => toggleFilter('freeDelivery')}
              className="justify-start h-8"
            >
              Free Delivery
            </Button>
            <Button
              variant={filters.fastDelivery ? "default" : "outline"}
              size="sm"
              onClick={() => toggleFilter('fastDelivery')}
              className="justify-start h-8"
            >
              <Zap className="w-3 h-3 mr-1" />
              Fast Delivery
            </Button>
            <Button
              variant={filters.highRating ? "default" : "outline"}
              size="sm"
              onClick={() => toggleFilter('highRating')}
              className="justify-start h-8"
            >
              <Star className="w-3 h-3 mr-1" />
              High Rating
            </Button>
            <Button
              variant={filters.lowFee ? "default" : "outline"}
              size="sm"
              onClick={() => toggleFilter('lowFee')}
              className="justify-start h-8"
            >
              Low Fee
            </Button>
          </div>
        </Card>
      )}

      {/* Content */}
      {viewMode === 'map' ? (
        <MapView />
      ) : (
        <div className="space-y-3">
          {filteredStores.length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground mb-2">No stores match your filters</p>
              <Button variant="link" onClick={clearAllFilters} className="text-sm">
                Clear filters to see all stores
              </Button>
            </Card>
          ) : (
            filteredStores.map((store) => (
              <StoreCard 
                key={store.id} 
                store={store} 
                distance={storeDistances[store.id]} 
              />
            ))
          )}
        </div>
      )}

      <div className="mt-4 text-center">
        <Button variant="link" className="text-primary">
          View All {stores.length} Stores
        </Button>
      </div>
    </div>
  );
};