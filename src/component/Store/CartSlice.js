import {createSlice} from "@reduxjs/toolkit";

const CartSlice = createSlice({
    name:"CartSlice",
    initialState:{
        items:[],
        count:0
    },
    reducers:{
        AddItem:(state,action)=>{
            state.items.push({...action.payload,quantity:1});
            state.count++;
        },
        IncrementItem:(state,action)=>{
            const item = state.items.find(item=>item.id===action.payload.id);
            item.quantity+=1;
            state.count++;
        },
        DecrementItem:(state,action)=>{
            const item = state.items.find(item=>item.id===action.payload.id);
            if(item.quantity>1){
                item.quantity-=1;
            }
            else{
                state.items = state.items.filter(item=>item.id!=action.payload.id);
            }
            state.count--;
        }
    }
})

export const {AddItem, IncrementItem, DecrementItem} = CartSlice.actions;
export default CartSlice.reducer;