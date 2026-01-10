import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ProductsPageState } from "../../../lib/types/screen";
import { Product } from "../../../lib/types/product";

const initialState: ProductsPageState = {
    restaurant: null,
    chosenProduct: null,
    products: []
}

const productsPageSlice = createSlice({
    name: "productsPage",
    initialState,
    reducers: {
        setRestaurant: (state, action: PayloadAction<any>) => {
            state.restaurant = action.payload;
        },
        setChosenProduct: (state, action: PayloadAction<Product>) => {
            state.chosenProduct = action.payload;
        },       
        setProducts: (state, action: PayloadAction<Product[]>) => {
            state.products = action.payload;
        },

        // 🔹 Toggle like for a product
        toggleLike: (state, action: PayloadAction<{ productId: string; isLiked: boolean }>) => {
            const { productId, isLiked } = action.payload;

            // Update chosenProduct if matches
            if (state.chosenProduct?._id === productId) {
                state.chosenProduct.isLiked = isLiked;
                state.chosenProduct.productLikes = isLiked
                    ? (state.chosenProduct.productLikes || 0) + 1
                    : Math.max((state.chosenProduct.productLikes || 1) - 1, 0);
            }

            // Update products array
            state.products = state.products.map(p => {
                if (p._id === productId) {
                    const likes = p.productLikes || 0;
                    return {
                        ...p,
                        isLiked,
                        productLikes: isLiked ? likes + 1 : Math.max(likes - 1, 0)
                    };
                }
                return p;
            });
        },
    }
});

export const { setRestaurant, setChosenProduct, setProducts, toggleLike } = productsPageSlice.actions;
export default productsPageSlice.reducer;
