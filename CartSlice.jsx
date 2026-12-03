import {createSlice} from '@reduxjs/toolkit';
const cartSlice=createSlice({name:'cart',initialState:{items:[]},reducers:{
 addItem(state,{payload}){const item=state.items.find(i=>i.id===payload.id);if(item)item.quantity++;else state.items.push({...payload,quantity:1});},
 removeItem(state,{payload}){state.items=state.items.filter(i=>i.id!==payload);},
 updateQuantity(state,{payload:{id,quantity}}){const item=state.items.find(i=>i.id===id);if(!item)return;if(quantity<=0)state.items=state.items.filter(i=>i.id!==id);else item.quantity=quantity;}
}});
export const {addItem,removeItem,updateQuantity}=cartSlice.actions;
export default cartSlice.reducer;
