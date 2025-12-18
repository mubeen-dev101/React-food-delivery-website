import React, { createContext, useState } from 'react'
import { food_items } from '../food'



export const dataContext = createContext()
const UserContext = ({ children }) => {
    let [input,setinput] =useState("")
      let [Cate, setCate] = useState(food_items)
      let [showCart, setshowCart] = useState(false)
    let data = {
        input,
        setinput,
        Cate,
        setCate,
        showCart,
        setshowCart,


    }

    return (
        <div>
            <dataContext.Provider value={data}>
                {children}
            </dataContext.Provider>

        </div>
    )
}

export default UserContext;
