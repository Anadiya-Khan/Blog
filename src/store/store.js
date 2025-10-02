import { configureStore } from "@reduxjs/toolkit";
// configureStore is just like a store in a redus for storing the data
import authSlice from "./authSlice"
// authslice is the sections of store (login,logout etc)
const store = configureStore({
    reducer:{   // which slices (sections) will be handled by which state 
        auth : authSlice,
        // Todo : add more slices here for posts 
    }
});

export default store