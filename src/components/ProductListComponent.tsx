import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Search, 
  Filter, 
  Star, 
  Plus, 
  Minus,
  ShoppingCart,
  SlidersHorizontal
} from 'lucide-react';
import { Product } from '@/lib/supabase';

interface ProductListComponentProps {
  storeId: string;
  onProductClick?: (product: Product) => void;
  onAddToCart?: (product: Product, quantity: number) => void;
  className?: string;
}

interface CartItem {
  productId: string;
  quantity: number;
}

const mockProducts: Product[] = [
  // Sharma Grocery (store_id: '1')
  {
    id: '1',
    name: 'Premium Atta 10kg',
    description: 'High quality wheat flour for daily use',
    price: 450,
    mrp: 500,
    category: 'Grains',
    image_url: '/placeholder.svg',
    stock_quantity: 25,
    store_id: '1',
    is_available: true,
    created_at: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Basmati Rice 5kg',
    description: 'Premium aged basmati rice',
    price: 650,
    mrp: 750,
    category: 'Grains',
    image_url: '/placeholder.svg',
    stock_quantity: 15,
    store_id: '1',
    is_available: true,
    created_at: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Sunflower Oil 1L',
    description: 'Pure sunflower cooking oil',
    price: 150,
    mrp: 180,
    category: 'Oil',
    image_url: '/placeholder.svg',
    stock_quantity: 30,
    store_id: '1',
    is_available: true,
    created_at: new Date().toISOString()
  },
  {
    id: '4',
    name: 'Toor Dal 1kg',
    description: 'Premium quality toor dal',
    price: 120,
    mrp: 140,
    category: 'Pulses',
    image_url: '/placeholder.svg',
    stock_quantity: 20,
    store_id: '1',
    is_available: true,
    created_at: new Date().toISOString()
  },
  {
    id: '5',
    name: 'Amul Milk 1L',
    description: 'Fresh toned milk',
    price: 60,
    mrp: 65,
    category: 'Dairy',
    image_url: '/placeholder.svg',
    stock_quantity: 0,
    store_id: '1',
    is_available: false,
    created_at: new Date().toISOString()
  },
  {
    id: '6',
    name: 'Maggi Noodles 12-pack',
    description: '2-minute masala noodles',
    price: 144,
    mrp: 156,
    category: 'Instant Food',
    image_url: '/placeholder.svg',
    stock_quantity: 50,
    store_id: '1',
    is_available: true,
    created_at: new Date().toISOString()
  },
  
  // Fresh Basket (store_id: '2') - Vegetable store
  {
    id: '7',
    name: 'Organic Tomatoes 1kg',
    description: 'Fresh farm-grown organic tomatoes',
    price: 60,
    mrp: 80,
    category: 'Vegetables',
    image_url: '/placeholder.svg',
    stock_quantity: 40,
    store_id: '2',
    is_available: true,
    created_at: new Date().toISOString()
  },
  {
    id: '8',
    name: 'Organic Potatoes 2kg',
    description: 'Premium quality organic potatoes',
    price: 70,
    mrp: 90,
    category: 'Vegetables',
    image_url: '/placeholder.svg',
    stock_quantity: 35,
    store_id: '2',
    is_available: true,
    created_at: new Date().toISOString()
  },
  {
    id: '9',
    name: 'Fresh Spinach 500g',
    description: 'Locally sourced fresh green spinach',
    price: 40,
    mrp: 50,
    category: 'Leafy Greens',
    image_url: '/placeholder.svg',
    stock_quantity: 25,
    store_id: '2',
    is_available: true,
    created_at: new Date().toISOString()
  },
  {
    id: '10',
    name: 'Organic Carrots 1kg',
    description: 'Sweet and crunchy organic carrots',
    price: 55,
    mrp: 70,
    category: 'Vegetables',
    image_url: '/placeholder.svg',
    stock_quantity: 30,
    store_id: '2',
    is_available: true,
    created_at: new Date().toISOString()
  },
  
  // Organic Harvest (store_id: '7') - Vegetable store
  {
    id: '11',
    name: 'Organic Broccoli 500g',
    description: 'Fresh organic broccoli florets',
    price: 120,
    mrp: 150,
    category: 'Vegetables',
    image_url: '/placeholder.svg',
    stock_quantity: 20,
    store_id: '7',
    is_available: true,
    created_at: new Date().toISOString()
  },
  {
    id: '12',
    name: 'Organic Bell Peppers Mix 500g',
    description: 'Colorful mix of organic bell peppers',
    price: 130,
    mrp: 160,
    category: 'Vegetables',
    image_url: '/placeholder.svg',
    stock_quantity: 15,
    store_id: '7',
    is_available: true,
    created_at: new Date().toISOString()
  },
  {
    id: '13',
    name: 'Organic Kale 250g',
    description: 'Nutrient-rich organic kale leaves',
    price: 90,
    mrp: 110,
    category: 'Leafy Greens',
    image_url: '/placeholder.svg',
    stock_quantity: 18,
    store_id: '7',
    is_available: true,
    created_at: new Date().toISOString()
  },
  
  // Spice World (store_id: '8') - Grocery store
  {
    id: '14',
    name: 'Premium Turmeric Powder 200g',
    description: 'High-quality organic turmeric powder',
    price: 120,
    mrp: 150,
    category: 'Spices',
    image_url: '/placeholder.svg',
    stock_quantity: 40,
    store_id: '8',
    is_available: true,
    created_at: new Date().toISOString()
  },
  {
    id: '15',
    name: 'Garam Masala 100g',
    description: 'Authentic blend of aromatic spices',
    price: 90,
    mrp: 110,
    category: 'Spices',
    image_url: '/placeholder.svg',
    stock_quantity: 35,
    store_id: '8',
    is_available: true,
    created_at: new Date().toISOString()
  },
  {
    id: '16',
    name: 'Whole Cumin Seeds 150g',
    description: 'Premium quality whole cumin seeds',
    price: 80,
    mrp: 95,
    category: 'Spices',
    image_url: '/placeholder.svg',
    stock_quantity: 45,
    store_id: '8',
    is_available: true,
    created_at: new Date().toISOString()
  },
  
  // Sweet Delights (store_id: '9') - Bakery store
  {
    id: '17',
    name: 'Assorted Cookies Box 500g',
    description: 'Delicious assortment of freshly baked cookies',
    price: 250,
    mrp: 300,
    category: 'Bakery',
    image_url: '/placeholder.svg',
    stock_quantity: 25,
    store_id: '9',
    is_available: true,
    created_at: new Date().toISOString()
  },
  {
    id: '18',
    name: 'Chocolate Cake 1kg',
    description: 'Rich chocolate cake with ganache frosting',
    price: 450,
    mrp: 500,
    category: 'Bakery',
    image_url: '/placeholder.svg',
    stock_quantity: 10,
    store_id: '9',
    is_available: true,
    created_at: new Date().toISOString()
  },
  {
    id: '19',
    name: 'Fruit Danish Pastry 4pcs',
    description: 'Flaky pastries with assorted fruit fillings',
    price: 180,
    mrp: 220,
    category: 'Bakery',
    image_url: '/placeholder.svg',
    stock_quantity: 15,
    store_id: '9',
    is_available: true,
    created_at: new Date().toISOString()
  },
  
  // Health First (store_id: '10') - Grocery store
  {
    id: '20',
    name: 'Organic Quinoa 500g',
    description: 'Premium organic quinoa seeds',
    price: 350,
    mrp: 400,
    category: 'Health Foods',
    image_url: '/placeholder.svg',
    stock_quantity: 30,
    store_id: '10',
    is_available: true,
    created_at: new Date().toISOString()
  },
  {
    id: '21',
    name: 'Chia Seeds 250g',
    description: 'Nutrient-rich organic chia seeds',
    price: 280,
    mrp: 320,
    category: 'Health Foods',
    image_url: '/placeholder.svg',
    stock_quantity: 25,
    store_id: '10',
    is_available: true,
    created_at: new Date().toISOString()
  },
  {
    id: '22',
    name: 'Protein Bar Pack 6pcs',
    description: 'High protein bars with natural ingredients',
    price: 420,
    mrp: 480,
    category: 'Health Foods',
    image_url: '/placeholder.svg',
    stock_quantity: 40,
    store_id: '10',
    is_available: true,
    created_at: new Date().toISOString()
  }
];

const categories = ['All', 'Grains', 'Oil', 'Pulses', 'Dairy', 'Instant Food', 'Snacks', 'Beverages', 'Vegetables', 'Leafy Greens', 'Spices', 'Bakery', 'Health Foods'];

export const ProductListComponent: React.FC<ProductListComponentProps> = ({
  storeId,
  onProductClick,
  onAddToCart,
  className = ""
}) => {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(mockProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState<'name' | 'price' | 'rating'>('name');
  const [showFilters, setShowFilters] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    let filtered = products.filter(product => product.store_id === storeId);

    // Search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.price - b.price;
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    setFilteredProducts(filtered);
  }, [products, storeId, searchQuery, selectedCategory, sortBy]);

  const getCartQuantity = (productId: string): number => {
    const item = cartItems.find(item => item.productId === productId);
    return item ? item.quantity : 0;
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    setCartItems(prev => {
      const existing = prev.find(item => item.productId === productId);
      if (existing) {
        if (quantity <= 0) {
          return prev.filter(item => item.productId !== productId);
        }
        return prev.map(item =>
          item.productId === productId ? { ...item, quantity } : item
        );
      } else if (quantity > 0) {
        return [...prev, { productId, quantity }];
      }
      return prev;
    });

    if (quantity > 0) {
      onAddToCart?.(product, quantity);
    }
  };

  const getDiscountPercentage = (mrp: number, price: number): number => {
    return Math.round(((mrp - price) / mrp) * 100);
  };

  const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
    const cartQuantity = getCartQuantity(product.id);
    const discount = getDiscountPercentage(product.mrp, product.price);

    return (
      <Card className="p-4 hover:shadow-md transition-shadow">
        <div className="flex gap-3">
          {/* Product Image */}
          <div className="w-20 h-20 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
            <div className="text-2xl">🛒</div>
          </div>

          {/* Product Info */}
          <div className="flex-1">
            <div className="flex items-start justify-between mb-1">
              <div className="flex-1">
                <h3 className="font-medium text-sm leading-tight mb-1">{product.name}</h3>
                <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                  {product.description}
                </p>
              </div>
              
              {discount > 0 && (
                <Badge variant="destructive" className="text-xs ml-2">
                  {discount}% OFF
                </Badge>
              )}
            </div>

            {/* Price */}
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm font-semibold">₹{product.price}</span>
              {product.mrp > product.price && (
                <span className="text-xs text-muted-foreground line-through">
                  ₹{product.mrp}
                </span>
              )}
            </div>

            {/* Stock Status */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge 
                  variant={product.is_available ? "outline" : "secondary"}
                  className={`text-xs ${
                    product.is_available 
                      ? 'text-green-600 border-green-200' 
                      : 'text-red-600'
                  }`}
                >
                  {product.is_available ? `${product.stock_quantity} in stock` : 'Out of stock'}
                </Badge>
              </div>

              {/* Add to Cart Controls */}
              {product.is_available && (
                <div className="flex items-center gap-1">
                  {cartQuantity === 0 ? (
                    <Button
                      size="sm"
                      onClick={() => updateCartQuantity(product.id, 1)}
                      className="h-7 px-3 text-xs"
                    >
                      <Plus className="w-3 h-3 mr-1" />
                      Add
                    </Button>
                  ) : (
                    <div className="flex items-center gap-1 border rounded">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => updateCartQuantity(product.id, cartQuantity - 1)}
                        className="h-7 w-7 p-0"
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="px-2 text-sm font-medium min-w-[2rem] text-center">
                        {cartQuantity}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => updateCartQuantity(product.id, cartQuantity + 1)}
                        className="h-7 w-7 p-0"
                        disabled={cartQuantity >= product.stock_quantity}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>
    );
  };

  return (
    <div className={className}>
      {/* Search and Filters */}
      <div className="p-4 bg-card border-b">
        <div className="flex gap-2 mb-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9"
            />
          </div>
          <Button
            variant={showFilters ? "default" : "outline"}
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className="px-3"
          >
            <Filter className="w-4 h-4" />
          </Button>
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="whitespace-nowrap h-7 px-3 text-xs"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Sort Options */}
        {showFilters && (
          <div className="mt-3 pt-3 border-t">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'name' | 'price' | 'rating')}
                className="text-sm border rounded px-2 py-1"
              >
                <option value="name">Name</option>
                <option value="price">Price</option>
                <option value="rating">Rating</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Products Grid */}
      <div className="p-4">
        <div className="mb-4">
          <p className="text-sm text-muted-foreground">
            {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
            {selectedCategory !== 'All' && ` in ${selectedCategory}`}
          </p>
        </div>

        {filteredProducts.length === 0 ? (
          <Card className="p-8 text-center">
            <ShoppingCart className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <h3 className="font-medium mb-2">No products found</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Try adjusting your search or filters
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
            >
              Clear filters
            </Button>
          </Card>
        ) : (
          <div className="space-y-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};