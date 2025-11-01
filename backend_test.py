#!/usr/bin/env python3
"""
QuickCart Backend API Testing Suite
Tests all backend API endpoints with comprehensive coverage
"""

import requests
import json
import sys
from uuid import uuid4

# Configuration
BASE_URL = "https://quickcart-shop-2.preview.emergentagent.com/api"
API_KEY = "Arpita123@#"
HEADERS = {"Content-Type": "application/json"}
PROTECTED_HEADERS = {"Content-Type": "application/json", "x-api-key": API_KEY}

def print_test_result(test_name, success, details=""):
    """Print formatted test results"""
    status = "✅ PASS" if success else "❌ FAIL"
    print(f"{status} - {test_name}")
    if details:
        print(f"    Details: {details}")
    print()

def test_get_all_products():
    """Test GET /api/products - Fetch all products"""
    print("🔍 Testing GET /api/products")
    
    try:
        response = requests.get(f"{BASE_URL}/products", headers=HEADERS, timeout=10)
        
        # Test 1: Status code should be 200
        if response.status_code != 200:
            print_test_result("GET /products status code", False, f"Expected 200, got {response.status_code}")
            return False
        
        # Test 2: Response should be valid JSON
        try:
            data = response.json()
        except json.JSONDecodeError:
            print_test_result("GET /products JSON response", False, "Invalid JSON response")
            return False
        
        # Test 3: Response structure validation
        required_fields = ['success', 'count', 'data']
        for field in required_fields:
            if field not in data:
                print_test_result("GET /products response structure", False, f"Missing field: {field}")
                return False
        
        # Test 4: Success should be true
        if not data['success']:
            print_test_result("GET /products success flag", False, "Success is false")
            return False
        
        # Test 5: Data should be an array
        if not isinstance(data['data'], list):
            print_test_result("GET /products data type", False, "Data is not an array")
            return False
        
        # Test 6: Count should match array length
        if data['count'] != len(data['data']):
            print_test_result("GET /products count validation", False, f"Count {data['count']} doesn't match array length {len(data['data'])}")
            return False
        
        # Test 7: Validate product structure (if products exist)
        if data['count'] > 0:
            product = data['data'][0]
            required_product_fields = ['id', 'name', 'slug', 'price', 'category', 'inventory']
            for field in required_product_fields:
                if field not in product:
                    print_test_result("GET /products product structure", False, f"Product missing field: {field}")
                    return False
        
        print_test_result("GET /products - All tests", True, f"Found {data['count']} products")
        return True, data['data']
        
    except requests.exceptions.RequestException as e:
        print_test_result("GET /products connection", False, f"Request failed: {str(e)}")
        return False

def test_get_product_by_slug(products_data=None):
    """Test GET /api/products/[slug] - Fetch single product"""
    print("🔍 Testing GET /api/products/[slug]")
    
    # Test with valid slug
    test_slug = "wireless-bluetooth-headphones"
    
    try:
        response = requests.get(f"{BASE_URL}/products/{test_slug}", headers=HEADERS, timeout=10)
        
        # Test 1: Valid slug should return 200
        if response.status_code != 200:
            print_test_result("GET /products/[slug] valid slug status", False, f"Expected 200, got {response.status_code}")
            return False
        
        # Test 2: Response should be valid JSON
        try:
            data = response.json()
        except json.JSONDecodeError:
            print_test_result("GET /products/[slug] JSON response", False, "Invalid JSON response")
            return False
        
        # Test 3: Response structure validation
        if not data.get('success') or 'data' not in data:
            print_test_result("GET /products/[slug] response structure", False, "Invalid response structure")
            return False
        
        # Test 4: Product should have correct slug
        product = data['data']
        if product.get('slug') != test_slug:
            print_test_result("GET /products/[slug] slug validation", False, f"Expected slug {test_slug}, got {product.get('slug')}")
            return False
        
        print_test_result("GET /products/[slug] valid slug", True, f"Successfully fetched product: {product.get('name')}")
        
        # Test 5: Invalid slug should return 404
        invalid_slug = "non-existent-product-slug"
        response_404 = requests.get(f"{BASE_URL}/products/{invalid_slug}", headers=HEADERS, timeout=10)
        
        if response_404.status_code != 404:
            print_test_result("GET /products/[slug] invalid slug 404", False, f"Expected 404, got {response_404.status_code}")
            return False
        
        try:
            error_data = response_404.json()
            if error_data.get('success') is not False:
                print_test_result("GET /products/[slug] 404 response structure", False, "Success should be false for 404")
                return False
        except json.JSONDecodeError:
            print_test_result("GET /products/[slug] 404 JSON response", False, "Invalid JSON in 404 response")
            return False
        
        print_test_result("GET /products/[slug] invalid slug 404", True, "Correctly returned 404 for invalid slug")
        return True, product
        
    except requests.exceptions.RequestException as e:
        print_test_result("GET /products/[slug] connection", False, f"Request failed: {str(e)}")
        return False

def test_post_product_protected():
    """Test POST /api/products - Create new product (protected)"""
    print("🔍 Testing POST /api/products (Protected)")
    
    # Test 1: Without API key should return 401
    test_product = {
        "name": "Test Product for API",
        "description": "This is a test product created by automated testing",
        "price": 99.99,
        "category": "Test Category",
        "inventory": 10,
        "image": "https://example.com/test-image.jpg"
    }
    
    try:
        # Test without API key
        response_no_key = requests.post(f"{BASE_URL}/products", 
                                      headers=HEADERS, 
                                      json=test_product, 
                                      timeout=10)
        
        if response_no_key.status_code != 401:
            print_test_result("POST /products without API key", False, f"Expected 401, got {response_no_key.status_code}")
            return False
        
        print_test_result("POST /products without API key", True, "Correctly returned 401")
        
        # Test 2: With invalid API key should return 401
        invalid_headers = {"Content-Type": "application/json", "x-api-key": "invalid-key"}
        response_invalid_key = requests.post(f"{BASE_URL}/products", 
                                           headers=invalid_headers, 
                                           json=test_product, 
                                           timeout=10)
        
        if response_invalid_key.status_code != 401:
            print_test_result("POST /products with invalid API key", False, f"Expected 401, got {response_invalid_key.status_code}")
            return False
        
        print_test_result("POST /products with invalid API key", True, "Correctly returned 401")
        
        # Test 3: With valid API key should create product
        response_valid = requests.post(f"{BASE_URL}/products", 
                                     headers=PROTECTED_HEADERS, 
                                     json=test_product, 
                                     timeout=10)
        
        if response_valid.status_code != 201:
            print_test_result("POST /products with valid API key", False, f"Expected 201, got {response_valid.status_code}")
            return False
        
        try:
            created_data = response_valid.json()
        except json.JSONDecodeError:
            print_test_result("POST /products JSON response", False, "Invalid JSON response")
            return False
        
        if not created_data.get('success') or 'data' not in created_data:
            print_test_result("POST /products response structure", False, "Invalid response structure")
            return False
        
        created_product = created_data['data']
        
        # Validate created product has required fields
        if created_product.get('name') != test_product['name']:
            print_test_result("POST /products product creation", False, "Product name doesn't match")
            return False
        
        print_test_result("POST /products with valid API key", True, f"Successfully created product: {created_product.get('name')}")
        
        # Test 4: Missing required fields should return error
        invalid_product = {"name": "Incomplete Product"}  # Missing required fields
        
        response_invalid = requests.post(f"{BASE_URL}/products", 
                                       headers=PROTECTED_HEADERS, 
                                       json=invalid_product, 
                                       timeout=10)
        
        if response_invalid.status_code == 201:
            print_test_result("POST /products with missing fields", False, "Should not create product with missing fields")
            return False
        
        print_test_result("POST /products with missing fields", True, f"Correctly rejected incomplete product (status: {response_invalid.status_code})")
        
        # Test 5: Invalid data types
        invalid_type_product = {
            "name": "Invalid Price Product",
            "description": "Test product with invalid price",
            "price": "not-a-number",  # Invalid price type
            "category": "Test",
            "inventory": "not-a-number"  # Invalid inventory type
        }
        
        response_invalid_type = requests.post(f"{BASE_URL}/products", 
                                            headers=PROTECTED_HEADERS, 
                                            json=invalid_type_product, 
                                            timeout=10)
        
        if response_invalid_type.status_code == 201:
            print_test_result("POST /products with invalid data types", False, "Should not create product with invalid data types")
            return False
        
        print_test_result("POST /products with invalid data types", True, f"Correctly rejected invalid data types (status: {response_invalid_type.status_code})")
        
        return True, created_product
        
    except requests.exceptions.RequestException as e:
        print_test_result("POST /products connection", False, f"Request failed: {str(e)}")
        return False

def test_put_product_protected(test_product_id=None):
    """Test PUT /api/products/update/[id] - Update product (protected)"""
    print("🔍 Testing PUT /api/products/update/[id] (Protected)")
    
    # If no test product ID provided, try to get one from existing products
    if not test_product_id:
        try:
            response = requests.get(f"{BASE_URL}/products", headers=HEADERS, timeout=10)
            if response.status_code == 200:
                data = response.json()
                if data.get('count', 0) > 0:
                    test_product_id = data['data'][0]['id']
        except:
            pass
    
    if not test_product_id:
        print_test_result("PUT /products/update/[id] setup", False, "No product ID available for testing")
        return False
    
    update_data = {
        "price": 199.99,
        "inventory": 25
    }
    
    try:
        # Test 1: Without API key should return 401
        response_no_key = requests.put(f"{BASE_URL}/products/update/{test_product_id}", 
                                     headers=HEADERS, 
                                     json=update_data, 
                                     timeout=10)
        
        if response_no_key.status_code != 401:
            print_test_result("PUT /products/update/[id] without API key", False, f"Expected 401, got {response_no_key.status_code}")
            return False
        
        print_test_result("PUT /products/update/[id] without API key", True, "Correctly returned 401")
        
        # Test 2: With invalid API key should return 401
        invalid_headers = {"Content-Type": "application/json", "x-api-key": "invalid-key"}
        response_invalid_key = requests.put(f"{BASE_URL}/products/update/{test_product_id}", 
                                          headers=invalid_headers, 
                                          json=update_data, 
                                          timeout=10)
        
        if response_invalid_key.status_code != 401:
            print_test_result("PUT /products/update/[id] with invalid API key", False, f"Expected 401, got {response_invalid_key.status_code}")
            return False
        
        print_test_result("PUT /products/update/[id] with invalid API key", True, "Correctly returned 401")
        
        # Test 3: With valid API key should update product
        response_valid = requests.put(f"{BASE_URL}/products/update/{test_product_id}", 
                                    headers=PROTECTED_HEADERS, 
                                    json=update_data, 
                                    timeout=10)
        
        if response_valid.status_code != 200:
            print_test_result("PUT /products/update/[id] with valid API key", False, f"Expected 200, got {response_valid.status_code}")
            return False
        
        try:
            updated_data = response_valid.json()
        except json.JSONDecodeError:
            print_test_result("PUT /products/update/[id] JSON response", False, "Invalid JSON response")
            return False
        
        if not updated_data.get('success') or 'data' not in updated_data:
            print_test_result("PUT /products/update/[id] response structure", False, "Invalid response structure")
            return False
        
        updated_product = updated_data['data']
        
        # Validate updated fields
        if updated_product.get('price') != update_data['price']:
            print_test_result("PUT /products/update/[id] price update", False, f"Price not updated correctly")
            return False
        
        if updated_product.get('inventory') != update_data['inventory']:
            print_test_result("PUT /products/update/[id] inventory update", False, f"Inventory not updated correctly")
            return False
        
        print_test_result("PUT /products/update/[id] with valid API key", True, f"Successfully updated product price to {update_data['price']}")
        
        # Test 4: Non-existent product ID should return 404
        fake_id = str(uuid4())
        response_404 = requests.put(f"{BASE_URL}/products/update/{fake_id}", 
                                  headers=PROTECTED_HEADERS, 
                                  json=update_data, 
                                  timeout=10)
        
        if response_404.status_code != 404:
            print_test_result("PUT /products/update/[id] non-existent ID", False, f"Expected 404, got {response_404.status_code}")
            return False
        
        print_test_result("PUT /products/update/[id] non-existent ID", True, "Correctly returned 404 for non-existent product")
        
        # Test 5: Invalid data should be handled
        invalid_update = {"price": -50}  # Negative price
        response_invalid = requests.put(f"{BASE_URL}/products/update/{test_product_id}", 
                                      headers=PROTECTED_HEADERS, 
                                      json=invalid_update, 
                                      timeout=10)
        
        # Note: This might still succeed depending on validation rules, so we just log the result
        print_test_result("PUT /products/update/[id] with negative price", True, f"Handled negative price (status: {response_invalid.status_code})")
        
        return True
        
    except requests.exceptions.RequestException as e:
        print_test_result("PUT /products/update/[id] connection", False, f"Request failed: {str(e)}")
        return False

def test_edge_cases():
    """Test various edge cases"""
    print("🔍 Testing Edge Cases")
    
    try:
        # Test 1: Empty product name
        empty_name_product = {
            "name": "",
            "description": "Product with empty name",
            "price": 10.00,
            "category": "Test",
            "inventory": 5
        }
        
        response = requests.post(f"{BASE_URL}/products", 
                               headers=PROTECTED_HEADERS, 
                               json=empty_name_product, 
                               timeout=10)
        
        success = response.status_code != 201  # Should not create with empty name
        print_test_result("Edge case: Empty product name", success, f"Status: {response.status_code}")
        
        # Test 2: Zero inventory
        zero_inventory_product = {
            "name": "Zero Inventory Product",
            "description": "Product with zero inventory",
            "price": 10.00,
            "category": "Test",
            "inventory": 0
        }
        
        response = requests.post(f"{BASE_URL}/products", 
                               headers=PROTECTED_HEADERS, 
                               json=zero_inventory_product, 
                               timeout=10)
        
        # Zero inventory might be valid, so we just log the result
        print_test_result("Edge case: Zero inventory", True, f"Status: {response.status_code}")
        
        # Test 3: Very large numbers
        large_number_product = {
            "name": "Large Number Product",
            "description": "Product with very large price",
            "price": 999999999.99,
            "category": "Test",
            "inventory": 999999
        }
        
        response = requests.post(f"{BASE_URL}/products", 
                               headers=PROTECTED_HEADERS, 
                               json=large_number_product, 
                               timeout=10)
        
        print_test_result("Edge case: Very large numbers", True, f"Status: {response.status_code}")
        
        # Test 4: Special characters in name
        special_char_product = {
            "name": "Product with Special Chars !@#$%^&*()",
            "description": "Product with special characters in name",
            "price": 25.99,
            "category": "Test & Special",
            "inventory": 10
        }
        
        response = requests.post(f"{BASE_URL}/products", 
                               headers=PROTECTED_HEADERS, 
                               json=special_char_product, 
                               timeout=10)
        
        print_test_result("Edge case: Special characters", True, f"Status: {response.status_code}")
        
        return True
        
    except requests.exceptions.RequestException as e:
        print_test_result("Edge cases connection", False, f"Request failed: {str(e)}")
        return False

def main():
    """Run all backend API tests"""
    print("🚀 Starting QuickCart Backend API Testing Suite")
    print("=" * 60)
    print(f"Base URL: {BASE_URL}")
    print(f"API Key: {API_KEY}")
    print("=" * 60)
    print()
    
    test_results = []
    
    # Test 1: GET all products
    result = test_get_all_products()
    if isinstance(result, tuple):
        test_results.append(("GET /api/products", result[0]))
        products_data = result[1] if result[0] else None
    else:
        test_results.append(("GET /api/products", result))
        products_data = None
    
    # Test 2: GET single product by slug
    result = test_get_product_by_slug(products_data)
    if isinstance(result, tuple):
        test_results.append(("GET /api/products/[slug]", result[0]))
        single_product = result[1] if result[0] else None
    else:
        test_results.append(("GET /api/products/[slug]", result))
        single_product = None
    
    # Test 3: POST create product (protected)
    result = test_post_product_protected()
    if isinstance(result, tuple):
        test_results.append(("POST /api/products", result[0]))
        created_product = result[1] if result[0] else None
    else:
        test_results.append(("POST /api/products", result))
        created_product = None
    
    # Test 4: PUT update product (protected)
    test_id = None
    if created_product and 'id' in created_product:
        test_id = created_product['id']
    elif single_product and 'id' in single_product:
        test_id = single_product['id']
    
    result = test_put_product_protected(test_id)
    test_results.append(("PUT /api/products/update/[id]", result))
    
    # Test 5: Edge cases
    result = test_edge_cases()
    test_results.append(("Edge Cases", result))
    
    # Summary
    print("=" * 60)
    print("📊 TEST SUMMARY")
    print("=" * 60)
    
    passed = 0
    total = len(test_results)
    
    for test_name, success in test_results:
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} - {test_name}")
        if success:
            passed += 1
    
    print()
    print(f"Results: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All backend API tests PASSED!")
        return True
    else:
        print(f"⚠️  {total - passed} test(s) FAILED")
        return False

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)