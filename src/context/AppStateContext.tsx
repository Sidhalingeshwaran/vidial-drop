"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import confetti from "canvas-confetti";

export type Role = "CUSTOMER" | "HOTEL" | "DELIVERY" | "ADMIN";

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  deliveryTime: number;
  hotelId: string;
  hotelName: string;
}

export interface Hotel {
  id: string;
  name: string;
  logo: string;
  rating: number;
  commissionRate: number; // e.g. 8% - 10%
  prepTime: number; // in mins
  earnings: number;
  ordersCount: number;
  menu: MenuItem[];
}

export interface CartItem {
  food: MenuItem;
  quantity: number;
}

export type OrderStatus =
  | "PLACED"
  | "ACCEPTED"
  | "PREPARING"
  | "READY_FOR_PICKUP"
  | "PICKED_UP"
  | "ARRIVED_AT_GATE"
  | "COMPLETED";

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  customerRoom: string;
  customerPhone: string;
  hotelId: string;
  hotelName: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  commission: number; // calculated at order time based on hotel's rate
  total: number;
  status: OrderStatus;
  counterNumber: number; // 1 to 5
  placedAt: string;
  batchId?: string;
  assignedDriver?: string;
  updatedAt: string;
}

export interface DeliveryPartner {
  id: string;
  name: string;
  phone: string;
  status: "IDLE" | "DELIVERING";
  activeBatchId?: string;
  totalDeliveries: number;
}

export interface Batch {
  id: string;
  driverId: string;
  driverName: string;
  orderIds: string[];
  status: "COLLECTING" | "IN_TRANSIT" | "ARRIVED_AT_GATE" | "COMPLETED";
  dispatchedAt?: string;
  createdAt: string;
}

interface AppStateContextProps {
  // Roles
  activeRole: Role;
  setActiveRole: (role: Role) => void;
  currentUser: {
    name: string;
    roomNumber: string;
    phone: string;
    email: string;
  };
  updateUser: (name: string, roomNumber: string, phone: string, email: string) => void;

  // Catalog
  hotels: Hotel[];
  setHotels: React.Dispatch<React.SetStateAction<Hotel[]>>;
  addMenuItem: (hotelId: string, item: Omit<MenuItem, "id" | "hotelId" | "hotelName">) => void;
  updateCommissionRate: (hotelId: string, newRate: number) => void;

  // Cart
  cart: CartItem[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, change: number) => void;
  clearCart: () => void;
  cartSubtotal: number;
  deliveryRadius: number; // in km (for testing, e.g. 3.2km or 6.5km)
  setDeliveryRadius: (r: number) => void;
  deliveryFee: number;

  // Order Flow
  orders: Order[];
  placeOrder: (counterNumber: number) => Promise<boolean>;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  rejectOrder: (orderId: string) => void;

  // Batch Delivery System
  batches: Batch[];
  deliveryPartners: DeliveryPartner[];
  batchTimer: number; // countdown in seconds (600 max)
  forceDispatchBatch: () => void;

  // Simulated GPS mapping coordinate
  deliveryLocationProgress: number; // 0 to 100% of motorcycle path to hostel gate
}

const AppStateContext = createContext<AppStateContextProps | undefined>(undefined);

// Initial Mock Hotels & Menu Items
const INITIAL_HOTELS: Hotel[] = [
  {
    id: "h1",
    name: "Biryani Mahal",
    logo: "🌶️",
    rating: 4.8,
    commissionRate: 9, // 9%
    prepTime: 20,
    earnings: 890,
    ordersCount: 4,
    menu: [
      { id: "f1", name: "Hyderabadi Chicken Biryani", price: 220, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=60", category: "Biriyani", rating: 4.8, deliveryTime: 25, hotelId: "h1", hotelName: "Biryani Mahal" },
      { id: "f2", name: "Paneer Biryani Deluxe", price: 180, image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500&auto=format&fit=crop&q=60", category: "Biriyani", rating: 4.6, deliveryTime: 22, hotelId: "h1", hotelName: "Biryani Mahal" },
      { id: "f3", name: "Spicy Egg Biryani", price: 150, image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&auto=format&fit=crop&q=60", category: "Biriyani", rating: 4.5, deliveryTime: 20, hotelId: "h1", hotelName: "Biryani Mahal" }
    ]
  },
  {
    id: "h2",
    name: "Spice Junction",
    logo: "🍲",
    rating: 4.7,
    commissionRate: 8, // 8%
    prepTime: 25,
    earnings: 1250,
    ordersCount: 6,
    menu: [
      { id: "f4", name: "South Indian Spl Meals", price: 120, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&auto=format&fit=crop&q=60", category: "Meals", rating: 4.7, deliveryTime: 30, hotelId: "h2", hotelName: "Spice Junction" },
      { id: "f5", name: "Paneer Butter Masala + 2 Naan", price: 160, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&auto=format&fit=crop&q=60", category: "Meals", rating: 4.8, deliveryTime: 28, hotelId: "h2", hotelName: "Spice Junction" },
      { id: "f6", name: "Healthy Avocado Salad", price: 150, image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&auto=format&fit=crop&q=60", category: "Healthy Food", rating: 4.5, deliveryTime: 15, hotelId: "h2", hotelName: "Spice Junction" }
    ]
  },
  {
    id: "h3",
    name: "Creamy Delights & Fast Food",
    logo: "🍦",
    rating: 4.9,
    commissionRate: 10, // 10%
    prepTime: 15,
    earnings: 650,
    ordersCount: 3,
    menu: [
      { id: "f7", name: "Double Cheese Juicy Burger", price: 140, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60", category: "Fast Food", rating: 4.9, deliveryTime: 15, hotelId: "h3", hotelName: "Creamy Delights & Fast Food" },
      { id: "f8", name: "Double Chocolate Brownie Fudge", price: 120, image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=500&auto=format&fit=crop&q=60", category: "Ice Cream", rating: 4.9, deliveryTime: 10, hotelId: "h3", hotelName: "Creamy Delights & Fast Food" },
      { id: "f9", name: "Golden Peri Peri Fries", price: 90, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&auto=format&fit=crop&q=60", category: "Fast Food", rating: 4.6, deliveryTime: 12, hotelId: "h3", hotelName: "Creamy Delights & Fast Food" },
      { id: "f10", name: "Vanilla Caramel Sundae", price: 90, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&auto=format&fit=crop&q=60", category: "Ice Cream", rating: 4.7, deliveryTime: 10, hotelId: "h3", hotelName: "Creamy Delights & Fast Food" }
    ]
  },
  {
    id: "h4",
    name: "Juice Palace & Cafe",
    logo: "🍓",
    rating: 4.6,
    commissionRate: 8, // 8%
    prepTime: 10,
    earnings: 480,
    ordersCount: 2,
    menu: [
      { id: "f11", name: "Fresh Mango Pulp Shake", price: 70, image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=500&auto=format&fit=crop&q=60", category: "Juice", rating: 4.6, deliveryTime: 10, hotelId: "h4", hotelName: "Juice Palace & Cafe" },
      { id: "f12", name: "Premium Strawberry Smoothie", price: 110, image: "https://images.unsplash.com/photo-1553530979-7ee52a2670c4?w=500&auto=format&fit=crop&q=60", category: "Juice", rating: 4.7, deliveryTime: 12, hotelId: "h4", hotelName: "Juice Palace & Cafe" },
      { id: "f13", name: "Loaded Cheese Sandwich", price: 90, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&auto=format&fit=crop&q=60", category: "Snacks", rating: 4.5, deliveryTime: 15, hotelId: "h4", hotelName: "Juice Palace & Cafe" }
    ]
  }
];

const INITIAL_DRIVERS: DeliveryPartner[] = [
  { id: "d1", name: "Rajesh Kumar", phone: "+91 91234 56789", status: "IDLE", totalDeliveries: 12 },
  { id: "d2", name: "Suresh Raina", phone: "+91 99887 76655", status: "IDLE", totalDeliveries: 8 }
];

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // active role defaults to Customer
  const [activeRole, setActiveRoleState] = useState<Role>("CUSTOMER");
  const [currentUser, setCurrentUser] = useState({
    name: "Priya Sharma",
    roomNumber: "302-A",
    phone: "+91 98765 43210",
    email: "priya.sharma@hostel.com"
  });

  const [hotels, setHotels] = useState<Hotel[]>(INITIAL_HOTELS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [deliveryRadius, setDeliveryRadius] = useState<number>(3.2); // Default under 5KM (Free Delivery)
  const [orders, setOrders] = useState<Order[]>([]);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [deliveryPartners, setDeliveryPartners] = useState<DeliveryPartner[]>(INITIAL_DRIVERS);

  // 10-Minute Batch Countdown Timer (600 seconds)
  const [batchTimer, setBatchTimer] = useState<number>(482); // start somewhere in-between for realistic demo
  const [deliveryLocationProgress, setDeliveryLocationProgress] = useState<number>(0);
  const motorcycleTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Sync role with localStorage
  useEffect(() => {
    const savedRole = localStorage.getItem("vidial_role") as Role;
    if (savedRole) setActiveRoleState(savedRole);

    const savedUser = localStorage.getItem("vidial_user");
    if (savedUser) setCurrentUser(JSON.parse(savedUser));

    const savedOrders = localStorage.getItem("vidial_orders");
    if (savedOrders) setOrders(JSON.parse(savedOrders));

    const savedBatches = localStorage.getItem("vidial_batches");
    if (savedBatches) setBatches(JSON.parse(savedBatches));

    const savedHotels = localStorage.getItem("vidial_hotels");
    if (savedHotels) setHotels(JSON.parse(savedHotels));
  }, []);

  const setActiveRole = (role: Role) => {
    setActiveRoleState(role);
    localStorage.setItem("vidial_role", role);
  };

  const updateUser = (name: string, roomNumber: string, phone: string, email: string) => {
    const updated = { name, roomNumber, phone, email };
    setCurrentUser(updated);
    localStorage.setItem("vidial_user", JSON.stringify(updated));
  };

  // 10-Minute Ticking Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setBatchTimer((prev) => {
        if (prev <= 1) {
          // Trigger automatic dispatch of pending orders in a batch
          setTimeout(() => triggerAutoBatchDispatch(), 100);
          return 600; // Reset to 10 minutes
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [orders]);

  // Delivery radius price calculation
  const deliveryFee = deliveryRadius <= 5 ? 0 : 25; // Beyond 5KM charge ₹25
  const cartSubtotal = cart.reduce((total, item) => total + item.food.price * item.quantity, 0);

  // Cart actions
  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((cartItem) => cartItem.food.id === item.id);
      if (existing) {
        return prev.map((cartItem) =>
          cartItem.food.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
        );
      }
      return [...prev, { food: item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((item) => item.food.id !== itemId));
  };

  const updateQuantity = (itemId: string, change: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.food.id === itemId) {
            const newQty = item.quantity + change;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => setCart([]);

  // Place Order (Triggered by Customer)
  const placeOrder = async (counterNumber: number): Promise<boolean> => {
    if (cart.length === 0) return false;

    // We assume the hotel of the first item in the cart is the main seller
    const targetHotel = hotels.find((h) => h.id === cart[0].food.hotelId) || hotels[0];

    const newOrder: Order = {
      id: "VD-" + Math.floor(100000 + Math.random() * 900000),
      customerId: "c_1",
      customerName: currentUser.name,
      customerRoom: currentUser.roomNumber,
      customerPhone: currentUser.phone,
      hotelId: targetHotel.id,
      hotelName: targetHotel.name,
      items: [...cart],
      subtotal: cartSubtotal,
      deliveryFee: deliveryFee,
      commission: Math.round(cartSubtotal * (targetHotel.commissionRate / 100)),
      total: cartSubtotal + deliveryFee,
      status: "PLACED",
      counterNumber: counterNumber,
      placedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem("vidial_orders", JSON.stringify(updatedOrders));

    // Clear cart & trigger confetti
    clearCart();
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.8 },
      colors: ["#FF6B00", "#FF2E00", "#FFFFFF"]
    });

    return true;
  };

  // Reject Order (Called by Hotel)
  const rejectOrder = (orderId: string) => {
    const updated = orders.filter((o) => o.id !== orderId);
    setOrders(updated);
    localStorage.setItem("vidial_orders", JSON.stringify(updated));
  };

  // Update Order Status (Manages the live pipeline)
  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    const updated = orders.map((o) => {
      if (o.id === orderId) {
        // Track stats when marked completed
        if (status === "COMPLETED" && o.status !== "COMPLETED") {
          // Increment earnings for hotel
          updateHotelStats(o.hotelId, o.subtotal);
          // Trigger delivery agent release
          if (o.assignedDriver) {
            releaseDriver(o.assignedDriver);
          }
          confetti({
            particleCount: 100,
            spread: 50,
            origin: { y: 0.5 },
            colors: ["#00FF00", "#FF6B00", "#FFFFFF"]
          });
        }
        return { ...o, status, updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
      }
      return o;
    });

    setOrders(updated);
    localStorage.setItem("vidial_orders", JSON.stringify(updated));

    // If order becomes PREPARING or READY_FOR_PICKUP, check if it can batch
    // Specifically, if order is READY_FOR_PICKUP and there is an active batch in IN_TRANSIT, sync order status.
  };

  // Update hotel earnings on completed order
  const updateHotelStats = (hotelId: string, amount: number) => {
    const updatedHotels = hotels.map((h) => {
      if (h.id === hotelId) {
        return {
          ...h,
          earnings: h.earnings + amount,
          ordersCount: h.ordersCount + 1
        };
      }
      return h;
    });
    setHotels(updatedHotels);
    localStorage.setItem("vidial_hotels", JSON.stringify(updatedHotels));
  };

  // Release driver after completed trip
  const releaseDriver = (driverId: string) => {
    setDeliveryPartners((prev) =>
      prev.map((d) => (d.id === driverId ? { ...d, status: "IDLE", totalDeliveries: d.totalDeliveries + 1 } : d))
    );
  };

  // Smart Batching Algorithm: Triggered when batch timer expires or manual trigger is clicked
  const forceDispatchBatch = () => {
    triggerAutoBatchDispatch();
  };

  const triggerAutoBatchDispatch = () => {
    // Find all orders that are either "ACCEPTED", "PREPARING", or "READY_FOR_PICKUP"
    const batchableOrders = orders.filter(
      (o) => (o.status === "ACCEPTED" || o.status === "PREPARING" || o.status === "READY_FOR_PICKUP") && !o.batchId
    );

    if (batchableOrders.length === 0) return;

    // Grab an idle delivery partner
    const idleDriver = deliveryPartners.find((d) => d.status === "IDLE") || deliveryPartners[0];
    if (!idleDriver) return;

    const newBatchId = "BATCH-" + Math.floor(1000 + Math.random() * 9000);

    const newBatch: Batch = {
      id: newBatchId,
      driverId: idleDriver.id,
      driverName: idleDriver.name,
      orderIds: batchableOrders.map((o) => o.id),
      status: "COLLECTING",
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Update active orders status to PICKED_UP (in transit in the batch)
    // Update driver state
    const updatedOrders = orders.map((o) => {
      if (batchableOrders.some((bo) => bo.id === o.id)) {
        return {
          ...o,
          status: "PICKED_UP" as OrderStatus,
          batchId: newBatchId,
          assignedDriver: idleDriver.name,
          updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
      }
      return o;
    });

    const updatedDrivers = deliveryPartners.map((d) =>
      d.id === idleDriver.id ? { ...d, status: "DELIVERING" as const, activeBatchId: newBatchId } : d
    );

    setOrders(updatedOrders);
    setDeliveryPartners(updatedDrivers);

    const updatedBatches = [newBatch, ...batches];
    setBatches(updatedBatches);

    localStorage.setItem("vidial_orders", JSON.stringify(updatedOrders));
    localStorage.setItem("vidial_batches", JSON.stringify(updatedBatches));

    // Reset countdown
    setBatchTimer(600);

    // Simulate motorcycle GPS pathing (from 0% to 100% in 15 seconds)
    simulateMotorcycleGPS(newBatchId);
  };

  const simulateMotorcycleGPS = (batchId: string) => {
    setDeliveryLocationProgress(0);
    if (motorcycleTimerRef.current) clearInterval(motorcycleTimerRef.current);

    let progress = 0;
    motorcycleTimerRef.current = setInterval(() => {
      progress += 5;
      setDeliveryLocationProgress(progress);

      if (progress >= 50) {
        // Halfway there
        updateBatchStatus(batchId, "IN_TRANSIT");
      }

      if (progress >= 100) {
        if (motorcycleTimerRef.current) clearInterval(motorcycleTimerRef.current);
        // Arrived at gate counter!
        updateBatchStatus(batchId, "ARRIVED_AT_GATE");
      }
    }, 1000);
  };

  const updateBatchStatus = (batchId: string, status: Batch["status"]) => {
    setBatches((prev) =>
      prev.map((b) => (b.id === batchId ? { ...b, status, dispatchedAt: b.dispatchedAt || new Date().toLocaleTimeString() } : b))
    );

    // Update all orders in this batch to match the new status
    const batch = batches.find((b) => b.id === batchId) || { orderIds: [] as string[] };
    let matchingOrderIds: string[] = [];

    setOrders((currentOrders) => {
      // Find orders belonging to the batch (either saved in context or state)
      const mapped = currentOrders.map((o) => {
        if (o.batchId === batchId) {
          matchingOrderIds.push(o.id);
          let targetStatus: OrderStatus = "PICKED_UP";
          if (status === "ARRIVED_AT_GATE") targetStatus = "ARRIVED_AT_GATE";
          if (status === "COMPLETED") targetStatus = "COMPLETED";
          return {
            ...o,
            status: targetStatus,
            updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };
        }
        return o;
      });
      localStorage.setItem("vidial_orders", JSON.stringify(mapped));
      return mapped;
    });
  };

  // Add menu item (Hotel Action)
  const addMenuItem = (hotelId: string, item: Omit<MenuItem, "id" | "hotelId" | "hotelName">) => {
    const hotel = hotels.find((h) => h.id === hotelId);
    if (!hotel) return;

    const newItem: MenuItem = {
      ...item,
      id: "f-" + Math.floor(1000 + Math.random() * 9000),
      hotelId: hotelId,
      hotelName: hotel.name
    };

    const updatedHotels = hotels.map((h) => {
      if (h.id === hotelId) {
        return {
          ...h,
          menu: [...h.menu, newItem]
        };
      }
      return h;
    });

    setHotels(updatedHotels);
    localStorage.setItem("vidial_hotels", JSON.stringify(updatedHotels));
  };

  // Update commission rate (Admin Action)
  const updateCommissionRate = (hotelId: string, newRate: number) => {
    const updatedHotels = hotels.map((h) => {
      if (h.id === hotelId) {
        return {
          ...h,
          commissionRate: newRate
        };
      }
      return h;
    });
    setHotels(updatedHotels);
    localStorage.setItem("vidial_hotels", JSON.stringify(updatedHotels));
  };

  return (
    <AppStateContext.Provider
      value={{
        activeRole,
        setActiveRole,
        currentUser,
        updateUser,
        hotels,
        setHotels,
        addMenuItem,
        updateCommissionRate,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartSubtotal,
        deliveryRadius,
        setDeliveryRadius,
        deliveryFee,
        orders,
        placeOrder,
        updateOrderStatus,
        rejectOrder,
        batches,
        deliveryPartners,
        batchTimer,
        forceDispatchBatch,
        deliveryLocationProgress
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (context === undefined) {
    throw new Error("useAppState must be used within an AppStateProvider");
  }
  return context;
};
