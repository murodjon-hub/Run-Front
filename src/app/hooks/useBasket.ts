import { useState } from "react";
import { CartItem } from "../../lib/types/search";

const useBasket = () => {

  const cartJson = localStorage.getItem("cartData");
  const currentCart: CartItem[] = cartJson ? JSON.parse(cartJson) : [];

  const [cartItems, setCartItems] = useState<CartItem[]>(currentCart);

  const updateStorage = (updated: CartItem[]) => {
    setCartItems(updated);
    localStorage.setItem("cartData", JSON.stringify(updated));
  };

  const onAdd = (input: CartItem) => {
    const exist = cartItems.find((item) => item._id === input._id);

    if (exist) {
      const updated = cartItems.map((item) =>
        item._id === input._id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      updateStorage(updated);
    } else {
      const updated = [...cartItems, { ...input, quantity: 1 }];
      updateStorage(updated);
    }
  };

  const onRemove = (input: CartItem) => {
    const exist = cartItems.find((item) => item._id === input._id);
    if (!exist) return;

    if (exist.quantity === 1) {
      const updated = cartItems.filter((item) => item._id !== input._id);
      updateStorage(updated);
    } else {
      const updated = cartItems.map((item) =>
        item._id === input._id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
      updateStorage(updated);
    }
  };

  const onDelete = (input: CartItem) => {
    const updated = cartItems.filter((item) => item._id !== input._id);
    updateStorage(updated);
  };

  const onDeleteAll = () => {
    setCartItems([]);
    localStorage.removeItem("cartData");
  };

  return {
    cartItems,
    onAdd,
    onRemove,
    onDelete,
    onDeleteAll,
  };
};

export default useBasket;
