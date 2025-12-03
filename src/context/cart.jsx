import { createContext, useContext, useEffect, useState } from "react";

const CartContext=createContext()
const CartProvider=({children})=>{
    const [cart,setCart]=useState([])
    useEffect(()=>{
        let existingitem=localStorage.getItem("cart")
        if(existingitem)
            setCart(JSON.parse(existingitem))
        
    },[])
    return (
        <CartContext.Provider value={[cart,setCart]}>
            {children}
        </CartContext.Provider>
    )
}

let useCart=()=>useContext(CartContext)

export {useCart,CartProvider}