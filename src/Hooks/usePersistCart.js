// src/hooks/usePersistCart.js
import { useEffect, useRef } from "react";
import { useAuth } from "../auth/AuthProvider";
import { useDispatch, useSelector } from "react-redux";

// You likely have an action to hydrate/replace the cart from storage.
// If not, we’ll add a tiny one in 7C.
import { replaceCart } from "../App/features/cart/cartSlice";

export default function usePersistCart() {
  const { user } = useAuth();
  const dispatch = useDispatch();
  const { cartList = [] } = useSelector((s) => s.cart || { cartList: [] });

  // Build a storage key that changes when the user changes
  const key = user?.id ? `bettermart:cart:${user.id}` : "bettermart:cart:guest";

  // Avoid double-hydration: track if we already loaded once for this key
  const loadedKeyRef = useRef(null);

  // 1) On mount / when user changes: hydrate from localStorage
  useEffect(() => {
    if (loadedKeyRef.current === key) return; // already loaded this key
    const raw = localStorage.getItem(key);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          dispatch(replaceCart(parsed));
        }
      } catch {}
    }
    loadedKeyRef.current = key;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, dispatch]);

  // 2) Whenever cartList changes: persist to storage
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(cartList));
  }, [key, cartList]);
}
