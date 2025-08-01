import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  Star, 
  Clock, 
  MapPin, 
  Phone, 
  Heart,
  Share2,
  Info
} from 'lucide-react';
import { Store } from '@/lib/supabase';

interface StoreHeaderComponentProps {
  store: Store;
  onBack?: () => void;
  onToggleFavorite?: (storeId: string) => void;
  isFavorite?: boolean;
  className?: string;
}

export const StoreHeaderComponent: React.FC<StoreHeaderComponentProps> = ({
  store,
  onBack,
  onToggleFavorite,
  isFavorite = false,
  className = ""
}) => {
  return (
    <div className={`bg-card border-b ${className}`}>
      {/* Header Navigation */}
      <div className="flex items-center justify-between p-4 border-b">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="p-2"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onToggleFavorite?.(store.id)}
            className="p-2"
          >
            <Heart 
              className={`w-5 h-5 ${
                isFavorite 
                  ? 'fill-red-500 text-red-500' 
                  : 'text-muted-foreground'
              }`} 
            />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="p-2"
          >
            <Share2 className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Store Info */}
      <div className="p-4">
        <div className="flex gap-4">
          {/* Store Image */}
          <div className="w-20 h-20 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
              <span className="text-primary font-semibold text-lg">
                {store.name.charAt(0)}
              </span>
            </div>
          </div>

          {/* Store Details */}
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h1 className="text-xl font-semibold">{store.name}</h1>
                <p className="text-sm text-muted-foreground">{store.description}</p>
              </div>
              
              {store.is_active && (
                <Badge variant="outline" className="text-green-600 border-green-200">
                  Open
                </Badge>
              )}
            </div>

            {/* Rating and Stats */}
            <div className="flex items-center gap-4 mb-3">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">{store.rating}</span>
                <span className="text-sm text-muted-foreground">(150+ reviews)</span>
              </div>
              
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>{store.delivery_time}</span>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>{store.address}</span>
              </div>
              
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4" />
                <span>{store.phone}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Delivery Info */}
        <Card className="mt-4 p-3 bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium">Delivery Info</span>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium">
                {store.delivery_fee === 0 ? 'Free Delivery' : `₹${store.delivery_fee} delivery fee`}
              </div>
              <div className="text-xs text-muted-foreground">
                Estimated delivery: {store.delivery_time}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};