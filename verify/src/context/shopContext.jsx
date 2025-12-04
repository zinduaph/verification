import { createContext } from "react";

export const shopContext = createContext()
export const backendUrl = import.meta.env.VITE_BACKEND_URL;

const ShopContextProvider = (props) => {

    const value = {
        backendUrl
    }
    return (
        <shopContext.Provider value={value}>
            {props.children}
        </shopContext.Provider>
    )
}
export default ShopContextProvider;
