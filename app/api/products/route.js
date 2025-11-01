import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Product from '@/lib/models/Product';
import { v4 as uuidv4 } from 'uuid';

// GET all products
export async function GET() {
  try {
    await connectDB();
    const products = await Product.find({}).sort({ createdAt: -1 });
    
    return NextResponse.json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

// POST - Create new product (protected)
export async function POST(request) {
  try {
    // Check API key
    const apiKey = request.headers.get('x-api-key');
    const expectedKey = process.env.ADMIN_API_KEY;
    console.log('Received API key:', apiKey);
    console.log('Expected API key:', expectedKey);
    console.log('Match:', apiKey === expectedKey);
    
    if (apiKey !== expectedKey) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized - Invalid API key' },
        { status: 401 }
      );
    }

    await connectDB();
    const body = await request.json();
    
    // Generate ID and slug if not provided
    const productData = {
      ...body,
      id: body.id || uuidv4(),
      slug: body.slug || body.name.toLowerCase().replace(/\s+/g, '-'),
      lastUpdated: new Date().toISOString(),
    };

    const product = await Product.create(productData);
    
    return NextResponse.json({
      success: true,
      data: product,
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create product' },
      { status: 500 }
    );
  }
}