import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Star, 
  ThumbsUp, 
  ThumbsDown, 
  MessageSquare,
  User,
  Plus
} from 'lucide-react';

interface Review {
  id: string;
  customerName: string;
  customerAvatar?: string;
  rating: number;
  comment: string;
  date: string;
  helpfulCount: number;
  isHelpful?: boolean;
  orderItems?: string[];
}

interface ReviewsComponentProps {
  storeId: string;
  onSubmitReview?: (review: Omit<Review, 'id' | 'date' | 'helpfulCount'>) => void;
  className?: string;
}

const mockReviews: Review[] = [
  {
    id: '1',
    customerName: 'Priya Sharma',
    rating: 5,
    comment: 'Excellent service and fresh products! The delivery was on time and all items were properly packed. Highly recommend this store.',
    date: '2024-01-15',
    helpfulCount: 12,
    orderItems: ['Atta 10kg', 'Rice 5kg', 'Oil 1L']
  },
  {
    id: '2',
    customerName: 'Rajesh Kumar',
    rating: 4,
    comment: 'Good quality products and reasonable prices. Delivery was a bit delayed but the store owner called to inform beforehand.',
    date: '2024-01-10',
    helpfulCount: 8,
    orderItems: ['Milk 1L', 'Bread', 'Eggs']
  },
  {
    id: '3',
    customerName: 'Anita Gupta',
    rating: 5,
    comment: 'Amazing local store! Very fresh vegetables and fruits. The shopkeeper is very helpful and friendly.',
    date: '2024-01-08',
    helpfulCount: 15,
    orderItems: ['Tomatoes', 'Onions', 'Potatoes']
  },
  {
    id: '4',
    customerName: 'Vikram Singh',
    rating: 3,
    comment: 'Average experience. Products are okay but could be better organized. Delivery was on time though.',
    date: '2024-01-05',
    helpfulCount: 3,
    orderItems: ['Dal 1kg', 'Noodles']
  },
  {
    id: '5',
    customerName: 'Meera Patel',
    rating: 5,
    comment: 'Best kirana store in the area! Always has everything I need and the quality is consistently good.',
    date: '2024-01-02',
    helpfulCount: 20,
    orderItems: ['Atta 5kg', 'Sugar 1kg', 'Tea']
  }
];

export const ReviewsComponent: React.FC<ReviewsComponentProps> = ({
  storeId,
  onSubmitReview,
  className = ""
}) => {
  const [reviews] = useState<Review[]>(mockReviews);
  const [showAddReview, setShowAddReview] = useState(false);
  const [newReview, setNewReview] = useState({
    customerName: '',
    rating: 0,
    comment: ''
  });

  // Calculate rating statistics
  const totalReviews = reviews.length;
  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews;
  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: reviews.filter(review => review.rating === rating).length,
    percentage: (reviews.filter(review => review.rating === rating).length / totalReviews) * 100
  }));

  const handleSubmitReview = () => {
    if (newReview.customerName && newReview.rating && newReview.comment) {
      onSubmitReview?.(newReview);
      setNewReview({ customerName: '', rating: 0, comment: '' });
      setShowAddReview(false);
    }
  };

  const StarRating: React.FC<{ rating: number; size?: 'sm' | 'md' | 'lg'; interactive?: boolean; onChange?: (rating: number) => void }> = ({ 
    rating, 
    size = 'sm', 
    interactive = false, 
    onChange 
  }) => {
    const sizeClasses = {
      sm: 'w-4 h-4',
      md: 'w-5 h-5',
      lg: 'w-6 h-6'
    };

    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${sizeClasses[size]} ${
              star <= rating 
                ? 'fill-yellow-400 text-yellow-400' 
                : 'text-gray-300'
            } ${interactive ? 'cursor-pointer hover:text-yellow-400' : ''}`}
            onClick={interactive ? () => onChange?.(star) : undefined}
          />
        ))}
      </div>
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className={className}>
      {/* Rating Summary */}
      <Card className="p-4 mb-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Customer Reviews</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowAddReview(!showAddReview)}
          >
            <Plus className="w-4 h-4 mr-1" />
            Add Review
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Overall Rating */}
          <div className="text-center">
            <div className="text-3xl font-bold mb-1">{averageRating.toFixed(1)}</div>
            <StarRating rating={Math.round(averageRating)} size="md" />
            <p className="text-sm text-muted-foreground mt-1">
              Based on {totalReviews} review{totalReviews !== 1 ? 's' : ''}
            </p>
          </div>

          {/* Rating Distribution */}
          <div className="space-y-2">
            {ratingDistribution.map(({ rating, count, percentage }) => (
              <div key={rating} className="flex items-center gap-2 text-sm">
                <span className="w-8">{rating} ⭐</span>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-yellow-400 h-2 rounded-full" 
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="w-8 text-right">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Add Review Form */}
      {showAddReview && (
        <Card className="p-4 mb-4">
          <h4 className="font-medium mb-3">Write a Review</h4>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium mb-1">Your Name</label>
              <Input
                placeholder="Enter your name"
                value={newReview.customerName}
                onChange={(e) => setNewReview(prev => ({ ...prev, customerName: e.target.value }))}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Rating</label>
              <StarRating
                rating={newReview.rating}
                size="lg"
                interactive
                onChange={(rating) => setNewReview(prev => ({ ...prev, rating }))}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Your Review</label>
              <Textarea
                placeholder="Share your experience with this store..."
                value={newReview.comment}
                onChange={(e) => setNewReview(prev => ({ ...prev, comment: e.target.value }))}
                rows={3}
              />
            </div>
            
            <div className="flex gap-2">
              <Button onClick={handleSubmitReview} size="sm">
                Submit Review
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowAddReview(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <Card key={review.id} className="p-4">
            <div className="flex items-start gap-3">
              {/* User Avatar */}
              <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-primary" />
              </div>

              {/* Review Content */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h5 className="font-medium">{review.customerName}</h5>
                    <div className="flex items-center gap-2">
                      <StarRating rating={review.rating} />
                      <span className="text-sm text-muted-foreground">
                        {formatDate(review.date)}
                      </span>
                    </div>
                  </div>
                  
                  <Badge variant="outline" className="text-xs">
                    Verified Purchase
                  </Badge>
                </div>

                <p className="text-sm mb-3 leading-relaxed">{review.comment}</p>

                {/* Ordered Items */}
                {review.orderItems && review.orderItems.length > 0 && (
                  <div className="mb-3">
                    <p className="text-xs text-muted-foreground mb-1">Ordered items:</p>
                    <div className="flex flex-wrap gap-1">
                      {review.orderItems.map((item, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Review Actions */}
                <div className="flex items-center gap-4">
                  <Button variant="ghost" size="sm" className="h-auto p-0 text-xs">
                    <ThumbsUp className="w-3 h-3 mr-1" />
                    Helpful ({review.helpfulCount})
                  </Button>
                  
                  <Button variant="ghost" size="sm" className="h-auto p-0 text-xs">
                    <MessageSquare className="w-3 h-3 mr-1" />
                    Reply
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center mt-6">
        <Button variant="outline">
          Load More Reviews
        </Button>
      </div>
    </div>
  );
};