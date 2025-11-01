import connectDB from '@/lib/db';
import Product from '@/lib/models/Product';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, AlertTriangle, ShoppingBag, DollarSign } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

// Force dynamic rendering (SSR)
export const dynamic = 'force-dynamic';
export const revalidate = 0;

async function getDashboardData() {
  try {
    await connectDB();
    const products = await Product.find({}).lean();
    
    const totalProducts = products.length;
    const lowStockItems = products.filter(p => p.inventory < 5);
    const totalValue = products.reduce((sum, p) => sum + (p.price * p.inventory), 0);
    const totalInventory = products.reduce((sum, p) => sum + p.inventory, 0);
    
    return {
      totalProducts,
      lowStockItems,
      totalValue,
      totalInventory,
      timestamp: new Date().toLocaleString(),
    };
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    return {
      totalProducts: 0,
      lowStockItems: [],
      totalValue: 0,
      totalInventory: 0,
      timestamp: new Date().toLocaleString(),
    };
  }
}

export default async function DashboardPage() {
  const data = await getDashboardData();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-5xl font-bold text-gray-900 mb-2">Inventory Dashboard</h1>
            <p className="text-gray-600 text-lg">Real-time inventory monitoring</p>
            <p className="text-sm text-gray-500 mt-1">Last updated: {data.timestamp}</p>
          </div>
          <Link href="/">
            <Button variant="outline" size="lg">
              Back to Store
            </Button>
          </Link>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-2 border-purple-200 hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total Products
              </CardTitle>
              <Package className="w-5 h-5 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{data.totalProducts}</div>
            </CardContent>
          </Card>
          
          <Card className="border-2 border-orange-200 hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total Inventory
              </CardTitle>
              <ShoppingBag className="w-5 h-5 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{data.totalInventory}</div>
              <p className="text-xs text-gray-500 mt-1">units</p>
            </CardContent>
          </Card>
          
          <Card className="border-2 border-green-200 hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total Value
              </CardTitle>
              <DollarSign className="w-5 h-5 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">${data.totalValue.toFixed(2)}</div>
            </CardContent>
          </Card>
          
          <Card className="border-2 border-red-200 hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Low Stock Items
              </CardTitle>
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-600">{data.lowStockItems.length}</div>
              <p className="text-xs text-gray-500 mt-1">items need restock</p>
            </CardContent>
          </Card>
        </div>
        
        {/* Low Stock Items */}
        {data.lowStockItems.length > 0 && (
          <Card className="border-2 border-red-200">
            <CardHeader className="bg-red-50">
              <CardTitle className="text-2xl flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-red-600" />
                Low Stock Alert
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {data.lowStockItems.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between p-4 bg-white rounded-lg border-2 border-red-100 hover:border-red-300 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={product.image || 'https://via.placeholder.com/80x80?text=Product'}
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div>
                        <h3 className="font-bold text-lg text-gray-900">{product.name}</h3>
                        <p className="text-sm text-gray-600">{product.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge className="bg-red-500 text-white text-lg px-4 py-2">
                        {product.inventory} left
                      </Badge>
                      <Link href={`/products/${product.slug}`}>
                        <Button variant="outline">View</Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
        
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            ⚡ This page uses SSR (Server-Side Rendering) - Data fetched on every request
          </p>
        </div>
      </div>
    </div>
  );
}