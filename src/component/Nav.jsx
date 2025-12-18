import React, { useContext, useEffect } from 'react'
import { IoFastFood } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";
import { LiaShoppingBagSolid } from "react-icons/lia";
import { dataContext } from '../context/UserContext';
import { food_items } from '../food';
import { useSelector } from 'react-redux';

export const Nav = () => {
    let { input, setinput, Cate, setCate, showCart, setshowCart } = useContext(dataContext)
    useEffect(() => {
        let newList = food_items.filter((item) => item.food_name.includes(input) || item.food_name.toLowerCase().includes(input))
        setCate(newList)
    }, [input])
    let items = useSelector(state => state.Cart)
    console.log(items);

    return (
        <div className='w-full h-[100px] flex justify-between items-center px-5 md:px-8'>
            <div className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl ' >
                <IoFastFood className='w-[30px] h-[30px] text-green-500' />
            </div>
            <form className='w-[70%] h-[60px] bg-white flex items-center px-5 gap-5 rounded-md shadow-md'
                onSubmit={
                    (e) => e.preventDefault
                }
            >
                <FaSearch className='text-green-500 w-5 h-5 md:w-20  ' />
                <input onChange={(e) => setinput(e.target.value)} value={input} type="text" placeholder='What You Want Today'
                    className='w-full outline-none text-[15px] md:text-[20px]' />
            </form>
            <div className='w-[60px] h-[60px] bg-white flex justify-center items-center 
            rounded-md shadow-xl relative cursor-pointer' onClick={() => {
                    setshowCart(true)
                }} >
                <span className='absolute top-0 right-2
                 text-green-500 font-bold  text-[18px]'>{items.length}</span>
                <LiaShoppingBagSolid className='w-[30px] h-[30px] text-green-500 ' />
            </div>

        </div>
    )
}


export default Nav