import { createSlice } from "@reduxjs/toolkit";


const counterSlice=createSlice({
        name:"counter",
        initialState:{
            value:0
        },
        reducers:{
            increment:(state)=>{
                state.value+=1;
            },
            decrement:(state)=>{
                state.value-=1;
            }, 
            increaseValue:(state,action)=>{
                state.value+=action.payload
            },
        
        decreaseValue:(state,action)=>{
            state.value-=action.payload
        },
        restart:(state)=>{
            state.value=0;
        }
    }


})
export const {increment,decrement,increaseValue,decreaseValue,restart}=counterSlice.actions
export default counterSlice.reducer
  