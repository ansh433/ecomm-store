"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";
import { products } from "@/data/products";
import type { BagItem, Product, ProductSize } from "@/types/commerce";

type HydratedBagItem = BagItem & {
  product: Product;
};

type BagContextValue = {
  items: BagItem[];
  hydratedItems: HydratedBagItem[];
  itemCount: number;
  subtotal: number;
  addItem: (productId: string, size: ProductSize) => void;
  removeItem: (productId: string, size: ProductSize) => void;
  updateQuantity: (productId: string, size: ProductSize, quantity: number) => void;
  clearBag: () => void;
};

const BagContext = createContext<BagContextValue | null>(null);
const STORAGE_KEY = "hard-launch-bag";

type BagProviderProps = {
  children: ReactNode;
};

export function BagProvider({ children }: BagProviderProps) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);

    if (stored) {
      try {
        const parsed = JSON.parse(stored) as BagItem[];
        setItems(parsed);
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }

    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, ready]);

  const addItem = useCallback((productId: string, size: ProductSize) => {
    setItems((current) => {
      const existing = current.find((item) => item.productId === productId && item.size === size);

      if (!existing) {
        return [...current, { productId, size, quantity: 1 }];
      }

      return current.map((item) =>
        item.productId === productId && item.size === size
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    });
  }, []);

  const removeItem = useCallback((productId: string, size: ProductSize) => {
    setItems((current) =>
      current.filter((item) => !(item.productId === productId && item.size === size))
    );
  }, []);

  const updateQuantity = useCallback(
    (productId: string, size: ProductSize, quantity: number) => {
      if (quantity <= 0) {
        removeItem(productId, size);
        return;
      }

      setItems((current) =>
        current.map((item) =>
          item.productId === productId && item.size === size ? { ...item, quantity } : item
        )
      );
    },
    [removeItem]
  );

  const clearBag = useCallback(() => {
    setItems([]);
  }, []);

  const hydratedItems = useMemo(() => {
    return items.flatMap((item) => {
      const product = products.find((entry) => entry.id === item.productId);

      if (!product) {
        return [];
      }

      return [{ ...item, product }];
    });
  }, [items]);

  const value = useMemo<BagContextValue>(() => {
    const itemCount = items.reduce((total, item) => total + item.quantity, 0);
    const subtotal = hydratedItems.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );

    return {
      items,
      hydratedItems,
      itemCount,
      subtotal,
      addItem,
      removeItem,
      updateQuantity,
      clearBag
    };
  }, [addItem, clearBag, hydratedItems, items, removeItem, updateQuantity]);

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag() {
  const context = useContext(BagContext);

  if (!context) {
    throw new Error("useBag must be used within BagProvider");
  }

  return context;
}
