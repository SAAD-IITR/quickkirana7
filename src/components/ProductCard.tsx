import React from 'react';
import { Plus, Minus, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Product } from '@/lib/supabase';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/hooks/use-toast';

interface ProductCardProps {
  product: Product;
  onAddToCart: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const { state, dispatch } = useCart();
  const { toast } = useToast();

  const cartItem = state.items.find(item => item.product.id === product.id);
  const quantity = cartItem?.quantity || 0;

  const addToCart = () => {
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        product,
        quantity: 1,
        store: {
          id: product.store_id,
          name: 'Current Store',
          description: '',
          rating: 4.5,
          delivery_time: '30 min',
          delivery_fee: 30,
          address: '',
          phone: '',
          image_url: '',
          is_active: true,
          created_at: ''
        }
      }
    });
    
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const updateQuantity = (newQuantity: number) => {
    dispatch({
      type: 'UPDATE_QUANTITY',
      payload: { productId: product.id, quantity: newQuantity }
    });
  };

  return (
    <Card className="p-3 hover:shadow-medium transition-all duration-200 hover-scale">
      {/* Product Image */}
      <div className="aspect-square bg-muted rounded-lg mb-3 relative overflow-hidden">
        <div className="w-full h-full flex items-center justify-center">
          <ShoppingBag className="w-12 h-12 text-muted-foreground" />
        </div>
        {product.stock_quantity < 5 && (
          <Badge 
            variant="destructive" 
            className="absolute top-2 left-2 text-xs"
          >
            Low Stock
          </Badge>
        )}
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        <h3 className="font-medium text-sm leading-tight line-clamp-2">
          {product.name}
        </h3>
        
        <p className="text-xs text-muted-foreground line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <div>
            <span className="font-semibold text-primary">₹{product.price}</span>
            {product.price > 100 && (
              <span className="text-xs text-muted-foreground line-through ml-1">
                ₹{Math.round(product.price * 1.2)}
              </span>
            )}
          </div>
          
          <Badge variant="outline" className="text-xs">
            {product.category}
          </Badge>
        </div>

        {/* Add to Cart / Quantity Controls */}
        {quantity === 0 ? (
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full" 
            onClick={addToCart}
            disabled={product.stock_quantity === 0}
          >
            {product.stock_quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
          </Button>
        ) : (
          <div className="flex items-center justify-between bg-primary/10 rounded-md p-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => updateQuantity(quantity - 1)}
            >
              <Minus className="w-4 h-4" />
            </Button>
            
            <span className="font-medium text-primary">{quantity}</span>
            
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => updateQuantity(quantity + 1)}
              disabled={quantity >= product.stock_quantity}
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
};