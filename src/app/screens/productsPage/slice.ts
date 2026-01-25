import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ProductsPageState } from "../../../lib/types/screen";
import { Product } from "../../../lib/types/product";

const initialState: ProductsPageState = {
  seller: null,
  chosenProduct: null,
  products: [],
};

const productsPageSlice = createSlice({
  name: "productsPage",
  initialState,
  reducers: {
    setSeller: (state, action: PayloadAction<any>) => {
      state.seller = action.payload;
    },
    setChosenProduct: (state, action: PayloadAction<Product>) => {
      state.chosenProduct = action.payload;
    },
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.products = action.payload;
    },
    // 🔹 Toggle like for a product
    toggleLike: (
      state,
      action: PayloadAction<{ productId: string; isLiked: boolean; productLikes: number }>
    ) => {
      const { productId, isLiked, productLikes } = action.payload;

      // Update products array
      state.products = state.products.map((p) =>
        p._id === productId ? { ...p, isLiked, productLikes } : p
      );

      // Update chosenProduct if it matches
      if (state.chosenProduct?._id === productId) {
        state.chosenProduct.isLiked = isLiked;
        state.chosenProduct.productLikes = productLikes;
      }
    },
  },
});

export const { setSeller, setChosenProduct, setProducts, toggleLike } =
  productsPageSlice.actions;
export default productsPageSlice.reducer;

