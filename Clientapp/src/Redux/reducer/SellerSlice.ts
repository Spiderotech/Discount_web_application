import { createSlice } from "@reduxjs/toolkit";


type RootState = {
    seller: {
      value: {
        id: string | null;
        email: string | null;
        image:string|null;
        access_token: string;
        refresh_token:string;
      };
    };
  };

const intialValue = {value:{id:null,
    email:null,
    image:null,
    access_token:"",
   
    
}}


export const sellerSlice=createSlice({
    name:"seller",
    initialState:intialValue,
    reducers:{
        login:(state,action)=>{
            console.log(intialValue);
               state.value= action.payload 
               console.log(state.value);
               
           
        },
        logout:()=>{
            localStorage.removeItem('access_token_admin')
            return intialValue
            
        }
    }
})

export const { login, logout } = sellerSlice.actions













