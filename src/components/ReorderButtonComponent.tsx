import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { RotateCcw, ShoppingCart, Clock, Plus } from 'lucide-react';

interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  image?: string;
}

interface LastOrder {
  id: string;
  date: string;
  items: OrderItem[];
  totalAmount: number;
  storeName: string;
}

interface ReorderButtonComponentProps {
  onReorder?: (items: OrderItem[]) => void;
  onViewHistory?: () => void;
  className?: string;
}

export const ReorderButtonComponent: React.FC<ReorderButtonComponentProps> = ({
  onReorder,
  onViewHistory,
  className = ""
}) => {
  const [lastOrder, setLastOrder] = useState<LastOrder | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Mock last order data - in real app, this would come from API/database
  useEffect(() => {
    // Simulate loading last order
    const mockLastOrder: LastOrder = {
      id: 'ORD123',
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
      items: [
        { id: '1', name: 'Atta 10kg', quantity: 1, price: 450 },
        { id: '2', name: 'Basmati Rice 5kg', quantity: 1, price: 650 },
        { id: '3', name: 'Sunflower Oil 1L', quantity: 2, price: 150 },
        { id: '4', name: 'Toor Dal 1kg', quantity: 1, price: 120 }
      ],
      totalAmount: 1520,
      storeName: 'Sharma Grocery'
    };
    setLastOrder(mockLastOrder);
  }, []);

  const handleReorder = async () => {
    if (!lastOrder) return;
    
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      onReorder?.(lastOrder.items);
    } catch (error) {
      console.error('Failed to reorder:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Yesterday';
    if (diffDays <= 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  if (!lastOrder) {
    return (
      <Card className={`p-4 bg-gradient-to-br from-gray-50 to-gray-100 border-gray-200 ${className}`}>
        <div className="flex items-center gap-2 mb-2">
          <RotateCcw className="w-5 h-5 text-gray-500" />
          <span className="text-sm font-medium text-gray-700">Order Again</span>
        </div>
        <p className="text-xs text-gray-500 mb-3">No previous orders found</p>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={onViewHistory}
          className="w-full"
        >
          View Order History
        </Button>
      </Card>
    );
  }

  return (
    <Card className={`p-4 bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200 hover:shadow-md transition-shadow cursor-pointer ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <RotateCcw className="w-5 h-5 text-yellow-700" />
          <span className="text-sm font-medium text-yellow-900">Order Again</span>
        </div>
        <Badge variant="secondary" className="text-xs">
          {lastOrder.items.length} items
        </Badge>
      </div>

      <div className="mb-3">
        <p className="text-xs text-yellow-700 mb-1">
          From {lastOrder.storeName} • {formatDate(lastOrder.date)}
        </p>
        <div className="flex flex-wrap gap-1 mb-2">
          {lastOrder.items.slice(0, 3).map((item, index) => (
            <span key={item.id} className="text-xs bg-yellow-200 text-yellow-800 px-2 py-1 rounded">
              {item.name}
              {index === 2 && lastOrder.items.length > 3 && (
                <span className="ml-1">+{lastOrder.items.length - 3}</span>
              )}
            </span>
          ))}
        </div>
        <p className="text-xs font-medium text-yellow-900">
          Total: ₹{lastOrder.totalAmount}
        </p>
      </div>

      <div className="flex gap-2">
        <Button 
          onClick={handleReorder}
          disabled={isLoading}
          className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white"
          size="sm"
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Adding...
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Reorder Now
            </div>
          )}
        </Button>
        <Button 
          variant="outline" 
          size="sm"
          onClick={onViewHistory}
          className="border-yellow-300 text-yellow-700 hover:bg-yellow-50"
        >
          <Clock className="w-4 h-4" />
        </Button>
      </div>
    </Card>
  );
};