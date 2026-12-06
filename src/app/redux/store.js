import { configureStore } from "@reduxjs/toolkit";
import contactSlice from "./frontend/contactSlice"
import loginSlice from "./admin/login/loginSlice"
import CategorySlice from "./admin/category/categorySlice"

export const store = configureStore({
    reducer: {
        contactSlice: contactSlice,
        loginSlice: loginSlice,
        CategorySlice : CategorySlice
    }
})
