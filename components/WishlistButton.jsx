'use client';

import { useState } from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function WishlistButton({ productId }) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
  };

  return (
    <Button
      onClick={toggleWishlist}
      variant="outline"
      size="icon"
      className={`border-2 transition-all ${
        isWishlisted
          ? 'bg-pink-500 text-white border-pink-500 hover:bg-pink-600'
          : 'border-pink-300 text-pink-500 hover:bg-pink-50'
      }`}
    >
      <Heart className="w-5 h-5" fill={isWishlisted ? 'currentColor' : 'none'} />
    </Button>
  );
}