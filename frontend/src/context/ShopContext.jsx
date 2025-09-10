// import React, { createContext, useState } from "react";
// import all_product from "../components/Assets/all_product"

// export const ShopContext = createContext(null);

// const getDefaultCart = ()=>{
//     let cart = {};
//     for(let index = 0; index < all_product.length+1; index++) {
//       cart[index] = 0;
//     }
//     return cart;
// }
//  const ShopContextProvider = (props)=>{

//     const[cartItems,setCartItems] = useState(getDefaultCart());
    
//     console.log(cartItems);
//       const addTOCart = (itemId)=>{
//         setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}));
//         console.log(cartItems);
//       }

//       const removeFromCart = (itemId)=>{
//         setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}));
//       }
     


//      const contextValue ={all_product,cartItems,addTOCart,removeFromCart};
//     return (
//         <ShopContext.Provider value={contextValue}>
//             {props.children}
//         </ShopContext.Provider>
//     )
// }

// export default ShopContextProvider;

import React, { createContext, useState } from "react";
import all_product from "../components/Assets/all_product";

export const ShopContext = createContext(null);

// Initialize default cart with product IDs
const getDefaultCart = () => {
    let cart = {};
    all_product.forEach(product => {
        cart[product.id] = 0; // Use product ID as the key
    });
    return cart;
};

const ShopContextProvider = (props) => {
    const [cartItems, setCartItems] = useState(getDefaultCart());

    // Function to add item to cart
    const addToCart = (itemId) => {
        setCartItems(prev => {
            const newCart = { ...prev, [itemId]: (prev[itemId] || 0) + 1 };
            console.log("Updated Cart:", newCart); // Correctly logs the updated cart
            return newCart;
        });
    };

    // Function to remove item from cart
    const removeFromCart = (itemId) => {
        setCartItems(prev => {
            if (prev[itemId] > 0) {
                return { ...prev, [itemId]: prev[itemId] - 1 };
            }
            return prev;
        });
    };
      
    const getTotalCartAmount = () => {
      let totalAmount = 0;
      for (const item in cartItems) {
          if (cartItems[item] > 0) {
              let itemInfo = all_product.find((product) => product.id === Number(item));
              totalAmount += itemInfo.new_price * cartItems[item];
          }
      }
      return totalAmount; // Move return outside the loop
  }
    
    const getTotalCartItems = ()=>{
      let totalItem = 0;
      for(const item in cartItems)
      {
        if(cartItems[item]>0)
        {
          totalItem += cartItems[item];
        }
      }
      return totalItem;
    }
    

    const contextValue = { getTotalCartItems, getTotalCartAmount,all_product, cartItems, addToCart, removeFromCart };

    return (
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    );
};

export default ShopContextProvider;
