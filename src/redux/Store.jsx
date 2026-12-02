import { configureStore } from "@reduxjs/toolkit"
import CreateSlice from "./CreateSlice"
const Store = configureStore({
    reducer: {
        cart: CreateSlice,
    }
})

export default Store
