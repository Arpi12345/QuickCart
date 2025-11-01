import connectDB from '@/lib/db';
import Product from '@/lib/models/Product';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Heart } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import WishlistButton from '@/components/WishlistButton';

async function getRecommendations() {
  try {
    await connectDB();
    const products = await Product.find({}).sort({ inventory: -1 }).limit(3).lean();
    return products;
  } catch (error) {
    console.error('Error fetching recommendations:', error);
    return [];
  }
}

export default async function RecommendationsPage() {
  const recommendations = await getRecommendations();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-orange-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-12 h-12 text-purple-600" />
            <h1 className="text-6xl font-bold text-gray-900">Top Picks for You</h1>
          </div>
          <p className="text-2xl text-gray-600">Our best-stocked items, just for you!</p>
          <Link href="/">
            <Button variant="outline" size="lg" className="mt-4">
              Back to Store
            </Button>
          </Link>
        </div>
        
        {recommendations.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-gray-600">No recommendations available</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {recommendations.map((product, index) => (
              <Card key={product.id} className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-4 border-purple-200">
                <div className="relative">
                  <img
                    src={product.image || 'https://via.placeholder.com/400x400?text=Product'}
                    alt={product.name}
                    className="w-full h-64 object-cover"
                  />
                  <Badge className="absolute top-4 left-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-lg px-4 py-2">
                    #{index + 1} Pick
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <Badge className="mb-3 bg-orange-500 text-white">
                    {product.category}
                  </Badge>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-orange-600">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="text-sm text-green-600 font-semibold">
                      {product.inventory} in stock
                    </span>
                  </div>
                </CardContent>
                <CardFooter className="p-6 pt-0 flex gap-2">
                  <Link href={`/products/${product.slug}`} className="flex-1">
                    <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white">
                      View Details
                    </Button>
                  </Link>
                  <WishlistButton productId={product.id} />
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
        
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            ⚡ This page uses Server Components - Rendered on the server with client-side interactivity
          </p>
        </div>
      </div>
    </div>
  );
}