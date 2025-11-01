import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Package, Calendar, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

// ISR: Revalidate every 60 seconds
export const revalidate = 60;

async function getProduct(slug) {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const response = await fetch(`${baseUrl}/api/products/${slug}`, {
      next: { revalidate: 60 },
    });
    
    if (!response.ok) {
      return null;
    }
    
    const data = await response.json();
    return data.success ? data.data : null;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

export default async function ProductDetailPage({ params }) {
  const product = await getProduct(params.slug);
  
  if (!product) {
    notFound();
  }
  
  const isLowStock = product.inventory < 5;
  const lastUpdated = new Date(product.lastUpdated).toLocaleString();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <Link href="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Products
          </Button>
        </Link>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="rounded-lg overflow-hidden shadow-2xl border-4 border-purple-200">
            <img
              src={product.image || 'https://via.placeholder.com/600x600?text=Product'}
              alt={product.name}
              className="w-full h-[500px] object-cover"
            />
          </div>
          
          {/* Product Details */}
          <div>
            <div className="mb-4">
              <Badge className="bg-purple-600 text-white text-lg px-4 py-1">
                {product.category}
              </Badge>
            </div>
            
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              {product.name}
            </h1>
            
            <p className="text-2xl text-gray-600 mb-6 leading-relaxed">
              {product.description}
            </p>
            
            <Card className="mb-6 border-2 border-orange-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl font-bold text-orange-600">
                    ${product.price.toFixed(2)}
                  </span>
                  <div className="flex items-center gap-2">
                    <Package className="w-5 h-5 text-gray-600" />
                    <span className={`text-lg font-semibold ${isLowStock ? 'text-red-600' : 'text-green-600'}`}>
                      {product.inventory} in stock
                    </span>
                  </div>
                </div>
                
                {isLowStock && (
                  <Badge className="bg-red-500 text-white mb-4">
                    ⚠️ Low Stock - Order Soon!
                  </Badge>
                )}
                
                <Button className="w-full bg-gradient-to-r from-orange-500 to-purple-600 hover:from-orange-600 hover:to-purple-700 text-white py-6 text-xl">
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
            
            <Card className="border-2 border-purple-100">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4 text-gray-900">Product Information</h3>
                <div className="space-y-3 text-gray-600">
                  <div className="flex items-center gap-2">
                    <Tag className="w-5 h-5" />
                    <span><strong>SKU:</strong> {product.id}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    <span><strong>Last Updated:</strong> {lastUpdated}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <p className="text-sm text-gray-500 mt-4 text-center">
              🔄 This page uses ISR (Incremental Static Regeneration) - Updates every 60 seconds
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}