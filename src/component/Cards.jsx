import React from 'react'
import image1 from "../assets/image1.avif"
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { useDispatch } from 'react-redux';
import { AddItem } from '../redux/CartSlice';
import { toast } from 'react-toastify';
const Cards = ({ name, image, id, price, type }) => {
    let dispatch = useDispatch()
    return (
        <div className='w-[300px] h-[400px] bg-white p-3 rounded-xl  flex flex-col gap-3 shadow-lg hover:border-2 border-green-300   ' >
            <div className='w-full h-[60%] overflow-hidden '>
                <img src={image} alt="" className='object-cover rounded-lg' />
            </div>
            <div className='text-2xl font-bold'>
                {name}
            </div>
            <div className='w-full flex justify-between items-center'>
                <div className='text-green-400 text-lg font-bold'> Rs{price}/-</div>
                <div className='flex justify-center items-center gap-2 text-green-400 text-lg font-semibold'>
                    {type === "veg" ? <LuLeafyGreen /> : <GiChickenOven />}
                    <span> {type}</span>
                </div>
            </div>
            <button className='w-full p-3 bg-green-500 rounded-lg  text-white  hover:bg-green-300 transition-all'
                onClick={() => {
                    dispatch(AddItem({ id: id, name: name, price: price, image: image, qty: 1 }));
                    toast("Item Added")
                }
                }>Add To Cart</button>
        </div>
    )
}

export default Cards