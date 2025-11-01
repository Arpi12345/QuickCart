'use client';

import Link from 'next/link';
import { ShoppingCart, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function ProductCard({ product }) {
  const isLowStock = product.inventory < 5;
  
  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 border-2 hover:border-orange-400">
      <div className="relative h-48 bg-gradient-to-br from-purple-100 to-orange-100 overflow-hidden">
        <img
          src={product.image || 'https://via.placeholder.com/400x400?text=Product'}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
        {isLowStock && (
          <Badge className="absolute top-2 right-2 bg-red-500 text-white">
            Low Stock
          </Badge>
        )}
        <Badge className="absolute top-2 left-2 bg-purple-600 text-white">
          {product.category}
        </Badge>
      </div>
      <CardContent className="p-4">
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-orange-600">
            ${product.price.toFixed(2)}
          </span>
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <Package className="w-4 h-4" />
            <span>{product.inventory} in stock</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Link href={`/products/${product.slug}`} className="w-full">
          <Button className="w-full bg-gradient-to-r from-orange-500 to-purple-600 hover:from-orange-600 hover:to-purple-700 text-white">
            <ShoppingCart className="w-4 h-4 mr-2" />
            View Details
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}