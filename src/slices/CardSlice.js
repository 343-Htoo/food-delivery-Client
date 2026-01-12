import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: []
}

export const cardSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            state.items = [...state.items, action.payload]
        },
        removeFromCart: (state, action) => {
            let newCart = [...state.items]
            let itemIndex = state.items.findIndex(item => item.id == action.payload.id)
            if (itemIndex >= 0) {
                newCart.splice(itemIndex, 1);
            } else {
                console.log('can not remove cart');

            }
            state.items = newCart;
        },
        emptyCart: (state, action) => {
            state.items = [];
        }
    }
})

export const { addToCart, removeFromCart, emptyCart } = cardSlice.actions
export const selectCartItems = (state) => state.cart.items
export const selectCartItemsById = (state, id) => state.cart.items.filter(item => item.id == id)
// စုစုပေါင်းဈေးနှုန်းတွက်ချက်မှု (item.price ကိုသုံးရန်ပြင်ဆင်ထားသည်)
export const selectCartTotal = state => state.cart.items.reduce((total, item) => total = total + item.price, 0)
// group items save with object design
export const selectGroupCartItem = (state) => {
    return state.cart.items.reduce((group, item) => {
        if (group[item.id]) {
            group[item.id].push(item)
        } else {
            group[item.id] = [item];
        }
        return group
    }, {});
}
export default cardSlice.reducer