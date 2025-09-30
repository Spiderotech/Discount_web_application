import { configureStore,combineReducers } from '@reduxjs/toolkit';
import { adminSlice } from './reducer/AdminSlice.ts';
import { userSlice } from './reducer/userSlice.ts';
import {sellerSlice} from './reducer/SellerSlice.ts'
import storage from 'redux-persist/lib/storage';
import { persistReducer } from 'redux-persist';


const persistConfig = {
    key: 'root',
    storage,
  };
  
  const rootReducer = combineReducers({
    user: userSlice.reducer,
    admin:adminSlice.reducer,
    seller:sellerSlice.reducer

   
  
  
    
  });
  
  const persistedReducer = persistReducer(persistConfig, rootReducer);
  
  const store = configureStore({
    reducer: persistedReducer,
  });
  
  export default store;