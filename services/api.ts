const BASE_URL = 'http://YOUR_GO_BACKEND_IP:8080/api/v1'; // သင်ရေးထားသော Go Server URL

// Go Backend Endpoints Structure
// GET /api/v1/restaurants
// GET /api/v1/shops
// POST /api/v1/orders

export const fetchRestaurants = async () => {
  try {
    const res = await fetch(`${BASE_URL}/restaurants`, { timeout: 3000 } as any);
    if (!res.ok) throw new Error('API Error');
    return await res.json();
  } catch (error) {
    console.log('Backend disconnected. Falling back to Sample Data...');
    return [
      {
        id: 'r1',
        name: 'The Burger Joint (Sample)',
        rating: '4.8',
        cuisine: 'Fast Food • Burgers',
        delivery: '20-30 min',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80',
        menu: [{ id: 'm1', name: 'Classic Cheese Burger', price: 6500 }],
      },
      // ... အခြား Sample Restaurants များ
    ];
  }
};

export const fetchShops = async () => {
  try {
    const res = await fetch(`${BASE_URL}/shops`, { timeout: 3000 } as any);
    if (!res.ok) throw new Error('API Error');
    return await res.json();
  } catch (error) {
    console.log('Backend disconnected. Falling back to Sample Shops Data...');
    return [
      {
        id: 's1',
        name: 'City Mart Express (Sample)',
        category: 'Grocery',
        rating: 4.8,
        time: '15-25 min',
        deliveryFee: 'Free',
        image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=500&q=80',
        products: [{ id: 'p1', name: 'Fresh Milk 1L', price: 4500 }],
      },
    ];
  }
};