import React, { useState, useEffect, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Search, Clock, TrendingUp, X } from 'lucide-react';

interface SearchBarComponentProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  className?: string;
}

const commonProducts = [
  'Atta', 'Rice', 'Oil', 'Milk', 'Sugar', 'Tea', 'Coffee', 'Onions', 'Potatoes', 'Tomatoes',
  'Dal', 'Bread', 'Eggs', 'Butter', 'Ghee', 'Salt', 'Wheat', 'Flour', 'Spices', 'Biscuits'
];

const popularItems = [
  'Atta 10kg', 'Basmati Rice', 'Sunflower Oil', 'Toor Dal', 'Amul Milk',
  'Red Onions', 'Fresh Tomatoes', 'Whole Wheat Bread', 'Brown Eggs'
];

export const SearchBarComponent: React.FC<SearchBarComponentProps> = ({
  placeholder = "Search Atta, Oil, Rice...",
  onSearch,
  className = ""
}) => {
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [filteredSuggestions, setFilteredSuggestions] = useState<string[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load recent searches from localStorage
    const stored = localStorage.getItem('recentSearches');
    if (stored) {
      setRecentSearches(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    if (query.trim()) {
      const filtered = commonProducts
        .filter(product => 
          product.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, 6);
      setFilteredSuggestions(filtered);
    } else {
      setFilteredSuggestions([]);
    }
  }, [query]);

  const handleSearch = (searchQuery: string) => {
    if (!searchQuery.trim()) return;
    
    // Add to recent searches
    const updatedRecent = [searchQuery, ...recentSearches.filter(s => s !== searchQuery)].slice(0, 5);
    setRecentSearches(updatedRecent);
    localStorage.setItem('recentSearches', JSON.stringify(updatedRecent));
    
    setQuery(searchQuery);
    setShowSuggestions(false);
    onSearch?.(searchQuery);
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    setShowSuggestions(true);
  };

  const handleInputFocus = () => {
    setShowSuggestions(true);
  };

  const handleInputBlur = (e: React.FocusEvent) => {
    // Delay hiding suggestions to allow clicking on them
    setTimeout(() => {
      if (!searchRef.current?.contains(e.relatedTarget as Node)) {
        setShowSuggestions(false);
      }
    }, 200);
  };

  return (
    <div ref={searchRef} className={`relative ${className}`}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input 
          placeholder={placeholder}
          value={query}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          onBlur={handleInputBlur}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleSearch(query);
            }
          }}
          className="pl-10 h-12 bg-muted border-0"
        />
      </div>

      {showSuggestions && (
        <Card className="absolute top-full left-0 right-0 mt-1 z-50 max-h-96 overflow-y-auto">
          <div className="p-2">
            {/* Recent Searches */}
            {recentSearches.length > 0 && !query.trim() && (
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium text-muted-foreground">Recent Searches</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearRecentSearches}
                    className="h-6 px-2 text-xs"
                  >
                    Clear
                  </Button>
                </div>
                <div className="space-y-1">
                  {recentSearches.map((search, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      className="w-full justify-start h-8 px-2 text-sm"
                      onClick={() => handleSearch(search)}
                    >
                      <Clock className="w-3 h-3 mr-2 text-muted-foreground" />
                      {search}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Popular Items */}
            {!query.trim() && (
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-muted-foreground">Popular Items</span>
                </div>
                <div className="space-y-1">
                  {popularItems.slice(0, 6).map((item, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      className="w-full justify-start h-8 px-2 text-sm"
                      onClick={() => handleSearch(item)}
                    >
                      <TrendingUp className="w-3 h-3 mr-2 text-muted-foreground" />
                      {item}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Auto-suggestions */}
            {query.trim() && filteredSuggestions.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Search className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-muted-foreground">Suggestions</span>
                </div>
                <div className="space-y-1">
                  {filteredSuggestions.map((suggestion, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      className="w-full justify-start h-8 px-2 text-sm"
                      onClick={() => handleSearch(suggestion)}
                    >
                      <Search className="w-3 h-3 mr-2 text-muted-foreground" />
                      {suggestion}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* No results */}
            {query.trim() && filteredSuggestions.length === 0 && (
              <div className="py-4 text-center text-sm text-muted-foreground">
                No suggestions found for "{query}"
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
};