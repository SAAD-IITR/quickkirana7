import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ChevronLeft, 
  ChevronRight, 
  Tag, 
  Zap, 
  Clock, 
  Filter,
  Star,
  Percent
} from 'lucide-react';

// Import offer SVG images
import discountOfferIcon from '@/assets/images/discount-offer.svg';
import flashSaleIcon from '@/assets/images/flash-sale.svg';
import seasonalOfferIcon from '@/assets/images/seasonal-offer.svg';

interface Offer {
  id: string;
  title: string;
  description: string;
  discount: number;
  discountType: 'percentage' | 'fixed';
  originalPrice?: number;
  currentPrice?: number;
  validUntil: string;
  image?: string;
  isFlashSale?: boolean;
  category: string;
  minOrderAmount?: number;
  storeId?: string;
  storeName?: string;
}

interface OffersCarouselComponentProps {
  onOfferClick?: (offer: Offer) => void;
  className?: string;
}

const mockOffers: Offer[] = [
  {
    id: '1',
    title: '50% OFF on Rice',
    description: 'Premium Basmati Rice at half price',
    discount: 50,
    discountType: 'percentage',
    originalPrice: 800,
    currentPrice: 400,
    validUntil: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), // 2 hours
    isFlashSale: true,
    category: 'grocery',
    storeName: 'Sharma Grocery',
    image: flashSaleIcon
  },
  {
    id: '2',
    title: 'Buy 2 Get 1 Free',
    description: 'Cooking Oil offer',
    discount: 33,
    discountType: 'percentage',
    originalPrice: 450,
    currentPrice: 300,
    validUntil: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // 24 hours
    category: 'oil',
    storeName: 'Fresh Basket',
    image: discountOfferIcon
  },
  {
    id: '3',
    title: '₹100 OFF',
    description: 'On orders above ₹500',
    discount: 100,
    discountType: 'fixed',
    validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days
    category: 'general',
    minOrderAmount: 500,
    storeName: 'Gupta Store',
    image: discountOfferIcon
  },
  {
    id: '4',
    title: 'Flash Sale - Atta',
    description: '10kg Premium Atta',
    discount: 30,
    discountType: 'percentage',
    originalPrice: 450,
    currentPrice: 315,
    validUntil: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(), // 6 hours
    isFlashSale: true,
    category: 'atta',
    storeName: 'Sharma Grocery',
    image: flashSaleIcon
  },
  {
    id: '5',
    title: 'Free Delivery',
    description: 'On all orders today',
    discount: 25,
    discountType: 'fixed',
    validUntil: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(), // 12 hours
    category: 'delivery',
    storeName: 'All Stores',
    image: seasonalOfferIcon
  }
];

export const OffersCarouselComponent: React.FC<OffersCarouselComponentProps> = ({
  onOfferClick,
  className = ""
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [filteredOffers, setFilteredOffers] = useState<Offer[]>(mockOffers);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'flash' | 'discount' | 'seasonal'>('all');
  const [autoPlay, setAutoPlay] = useState(true);

  // Auto-play carousel
  useEffect(() => {
    if (!autoPlay) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredOffers.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [filteredOffers.length, autoPlay]);

  // Filter offers
  useEffect(() => {
    let filtered = mockOffers;
    
    switch (selectedFilter) {
      case 'flash':
        filtered = mockOffers.filter(offer => offer.isFlashSale);
        break;
      case 'discount':
        filtered = mockOffers.filter(offer => offer.discount >= 30);
        break;
      case 'seasonal':
        // Mock seasonal filter - in real app would be based on actual seasons/events
        filtered = mockOffers.filter(offer => offer.category === 'grocery' || offer.category === 'atta');
        break;
      default:
        filtered = mockOffers;
    }
    
    setFilteredOffers(filtered);
    setCurrentIndex(0);
  }, [selectedFilter]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredOffers.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredOffers.length) % filteredOffers.length);
  };

  const formatTimeRemaining = (validUntil: string) => {
    const now = new Date();
    const end = new Date(validUntil);
    const diff = end.getTime() - now.getTime();
    
    if (diff <= 0) return 'Expired';
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 24) {
      const days = Math.floor(hours / 24);
      return `${days}d ${hours % 24}h left`;
    }
    
    return `${hours}h ${minutes}m left`;
  };

  if (filteredOffers.length === 0) {
    return (
      <div className={`p-4 ${className}`}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Top Offers</h2>
        </div>
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">No offers available for the selected filter</p>
        </Card>
      </div>
    );
  }

  return (
    <div className={`p-4 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Top Offers</h2>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <div className="flex gap-1">
            {(['all', 'flash', 'discount', 'seasonal'] as const).map((filter) => (
              <Button
                key={filter}
                variant={selectedFilter === filter ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedFilter(filter)}
                className="h-7 px-3 text-xs capitalize"
              >
                {filter === 'flash' && <Zap className="w-3 h-3 mr-1" />}
                {filter === 'discount' && <Percent className="w-3 h-3 mr-1" />}
                {filter}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Flash Sales Section */}
      {selectedFilter === 'flash' || selectedFilter === 'all' && (
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-orange-500" />
            <span className="text-sm font-medium text-orange-600">Flash Sales</span>
            <Badge variant="destructive" className="text-xs animate-pulse">
              Limited Time
            </Badge>
          </div>
        </div>
      )}

      {/* Carousel */}
      <div 
        className="relative"
        onMouseEnter={() => setAutoPlay(false)}
        onMouseLeave={() => setAutoPlay(true)}
      >
        <div className="overflow-hidden rounded-lg">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {filteredOffers.map((offer) => (
              <div key={offer.id} className="w-full flex-shrink-0">
                <Card 
                  className="p-4 cursor-pointer hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-primary/5 to-accent/10"
                  onClick={() => onOfferClick?.(offer)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {offer.isFlashSale && (
                        <Badge variant="destructive" className="text-xs animate-pulse">
                          <Zap className="w-3 h-3 mr-1" />
                          Flash Sale
                        </Badge>
                      )}
                      <Badge variant="secondary" className="text-xs">
                        {offer.category}
                      </Badge>
                    </div>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Clock className="w-3 h-3 mr-1" />
                      {formatTimeRemaining(offer.validUntil)}
                    </div>
                  </div>

                  <div className="flex mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-1">{offer.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{offer.description}</p>
                    </div>
                    {offer.image && (
                      <div className="ml-3">
                        <img src={offer.image} alt={offer.title} className="w-20 h-20 object-contain" />
                      </div>
                    )}
                    
                    {offer.originalPrice && offer.currentPrice && (
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-green-600">
                          ₹{offer.currentPrice}
                        </span>
                        <span className="text-sm text-muted-foreground line-through">
                          ₹{offer.originalPrice}
                        </span>
                        <Badge variant="outline" className="text-green-600 border-green-200">
                          {offer.discount}% OFF
                        </Badge>
                      </div>
                    )}

                    {offer.discountType === 'fixed' && !offer.originalPrice && (
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-green-600">
                          ₹{offer.discount} OFF
                        </span>
                        {offer.minOrderAmount && (
                          <span className="text-xs text-muted-foreground">
                            on orders above ₹{offer.minOrderAmount}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {offer.storeName}
                    </span>
                    <Button size="sm" className="bg-primary hover:bg-primary/90">
                      <Tag className="w-3 h-3 mr-1" />
                      Claim Offer
                    </Button>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation buttons */}
        {filteredOffers.length > 1 && (
          <>
            <Button
              variant="outline"
              size="sm"
              className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 p-0 bg-white/80 hover:bg-white"
              onClick={prevSlide}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 p-0 bg-white/80 hover:bg-white"
              onClick={nextSlide}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </>
        )}

        {/* Dots indicator */}
        {filteredOffers.length > 1 && (
          <div className="flex justify-center gap-1 mt-3">
            {filteredOffers.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-primary' : 'bg-muted-foreground/30'
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};