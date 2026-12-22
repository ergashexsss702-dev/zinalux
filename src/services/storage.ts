import { Product, Order, Customer, InstagramReel } from '../types';
import { INITIAL_PRODUCTS, INITIAL_REELS } from '../data/initialData';

const PRODUCTS_KEY = 'zinalux_products_v1';
const ORDERS_KEY = 'zinalux_orders_v1';
const CUSTOMERS_KEY = 'zinalux_customers_v1';
const REELS_KEY = 'zinalux_reels_v1';
const CURRENT_USER_KEY = 'zinalux_current_user_v1';

export const getProducts = (): Product[] => {
  const data = localStorage.getItem(PRODUCTS_KEY);
  if (!data) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(INITIAL_PRODUCTS));
    return INITIAL_PRODUCTS;
  }
  try {
    return JSON.parse(data);
  } catch {
    return INITIAL_PRODUCTS;
  }
};

export const saveProducts = (products: Product[]) => {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
};

export const addProduct = (product: Omit<Product, 'id'>) => {
  const products = getProducts();
  const newProduct: Product = {
    ...product,
    id: `prod-${Date.now()}`
  };
  saveProducts([newProduct, ...products]);
  return newProduct;
};

export const deleteProduct = (id: string) => {
  const products = getProducts();
  const filtered = products.filter(p => p.id !== id);
  saveProducts(filtered);
};

export const getOrders = (): Order[] => {
  const data = localStorage.getItem(ORDERS_KEY);
  if (!data) {
    const initialOrders: Order[] = [
      {
        id: 'ord-1',
        firstName: 'Alisher',
        lastName: 'Karimov',
        phone: '+998901234567',
        productType: 'Oshxona mebellari',
        notes: '3x4 o‘lchamdagi oshxona uchun o‘lchov olish kerak.',
        status: 'yangi',
        createdAt: new Date().toISOString()
      },
      {
        id: 'ord-2',
        firstName: 'Dilshod',
        lastName: 'Tursunov',
        phone: '+998919876543',
        productType: 'Yog‘och zinapoyalar',
        notes: 'Ikki qavatli uy uchun eman zinapoya.',
        status: 'bajarilmoqda',
        createdAt: new Date(Date.now() - 86400000).toISOString()
      }
    ];
    localStorage.setItem(ORDERS_KEY, JSON.stringify(initialOrders));
    return initialOrders;
  }
  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
};

export const saveOrders = (orders: Order[]) => {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
};

export const addOrder = (orderData: Omit<Order, 'id' | 'createdAt' | 'status'>) => {
  const orders = getOrders();
  const newOrder: Order = {
    ...orderData,
    id: `ord-${Date.now()}`,
    status: 'yangi',
    createdAt: new Date().toISOString()
  };
  saveOrders([newOrder, ...orders]);
  return newOrder;
};

export const updateOrderStatus = (id: string, status: Order['status']) => {
  const orders = getOrders();
  const updated = orders.map(o => o.id === id ? { ...o, status } : o);
  saveOrders(updated);
};

export const deleteOrder = (id: string) => {
  const orders = getOrders();
  const filtered = orders.filter(o => o.id !== id);
  saveOrders(filtered);
};

export const getCustomers = (): Customer[] => {
  const data = localStorage.getItem(CUSTOMERS_KEY);
  if (!data) {
    const initial: Customer[] = [
      {
        id: 'cust-1',
        firstName: 'Aziz',
        lastName: 'Niyozov',
        phone: '+998933332211',
        agreedToTerms: true,
        createdAt: new Date().toISOString()
      }
    ];
    localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(initial));
    return initial;
  }
  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
};

export const addCustomer = (custData: Omit<Customer, 'id' | 'createdAt'>) => {
  const customers = getCustomers();
  // Check if phone exists
  const existing = customers.find(c => c.phone === custData.phone);
  if (existing) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(existing));
    return existing;
  }
  const newCustomer: Customer = {
    ...custData,
    id: `cust-${Date.now()}`,
    createdAt: new Date().toISOString()
  };
  const updated = [newCustomer, ...customers];
  localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(updated));
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newCustomer));
  return newCustomer;
};

export const getCurrentUser = (): Customer | null => {
  const data = localStorage.getItem(CURRENT_USER_KEY);
  if (!data) return null;
  try {
    return JSON.parse(data);
  } catch {
    return null;
  }
};

export const logoutUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

export const getReels = (): InstagramReel[] => {
  const data = localStorage.getItem(REELS_KEY);
  if (!data) {
    localStorage.setItem(REELS_KEY, JSON.stringify(INITIAL_REELS));
    return INITIAL_REELS;
  }
  try {
    return JSON.parse(data);
  } catch {
    return INITIAL_REELS;
  }
};

export const saveReels = (reels: InstagramReel[]) => {
  localStorage.setItem(REELS_KEY, JSON.stringify(reels));
};
