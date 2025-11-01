'use client';

import { useState, useEffect } from 'react';
import ProductForm from '@/components/ProductForm';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Pencil, Trash2, Plus, Home } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { Toaster } from '@/components/ui/toaster';

export default function AdminPage() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products');
      const data = await response.json();
      
      if (data.success) {
        setProducts(data.data);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch products',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSuccess = (product, action) => {
    toast({
      title: 'Success!',
      description: `Product ${action} successfully`,
      className: 'bg-green-500 text-white',
    });
    
    setEditingProduct(null);
    fetchProducts();
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-purple-50">
      <Toaster />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-5xl font-bold text-gray-900 mb-2">Admin Panel</h1>
            <p className="text-gray-600 text-lg">Manage your product inventory</p>
          </div>
          <Link href="/">
            <Button variant="outline" size="lg">
              <Home className="w-4 h-4 mr-2" />
              Back to Store
            </Button>
          </Link>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div>
            <ProductForm
              onSuccess={handleSuccess}
              editProduct={editingProduct}
            />
            {editingProduct && (
              <Button
                onClick={handleCancelEdit}
                variant="outline"
                className="w-full mt-4"
              >
                Cancel Edit
              </Button>
            )}
          </div>
          
          <Card className="border-2 border-orange-200">
            <CardHeader className="bg-gradient-to-r from-orange-50 to-purple-50">
              <CardTitle className="text-2xl">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                  <span className="text-gray-700 font-medium">Total Products</span>
                  <Badge className="bg-purple-600 text-white text-xl px-4 py-2">
                    {products.length}
                  </Badge>
                </div>
                <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                  <span className="text-gray-700 font-medium">Low Stock Items</span>
                  <Badge className="bg-orange-600 text-white text-xl px-4 py-2">
                    {products.filter(p => p.inventory < 5).length}
                  </Badge>
                </div>
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <span className="text-gray-700 font-medium">Total Value</span>
                  <Badge className="bg-green-600 text-white text-xl px-4 py-2">
                    ${products.reduce((sum, p) => sum + (p.price * p.inventory), 0).toFixed(2)}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Products List */}
        <Card className="border-2 border-purple-200">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-orange-50">
            <CardTitle className="text-2xl flex items-center gap-2">
              <Plus className="w-6 h-6" />
              All Products ({products.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
                <p className="mt-4 text-gray-600">Loading products...</p>
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <p className="text-xl">No products yet</p>
                <p className="mt-2">Add your first product using the form above</p>
              </div>
            ) : (
              <div className="space-y-3">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between p-4 bg-white rounded-lg border-2 hover:border-orange-300 transition-colors"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <img
                        src={product.image || 'https://via.placeholder.com/80x80?text=Product'}
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-bold text-lg text-gray-900">{product.name}</h3>
                        <div className="flex items-center gap-4 mt-1">
                          <Badge variant="outline">{product.category}</Badge>
                          <span className="text-sm text-gray-600">Stock: {product.inventory}</span>
                          <span className="text-sm font-bold text-orange-600">${product.price}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        onClick={() => handleEdit(product)}
                        variant="outline"
                        size="sm"
                        className="border-purple-400 text-purple-600 hover:bg-purple-50"
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
        
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            💻 This page uses CSR (Client-Side Rendering) - Data fetched via API
          </p>
        </div>
      </div>
    </div>
  );
}