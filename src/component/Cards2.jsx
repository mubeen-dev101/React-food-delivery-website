import React from 'react'
import { MdDeleteForever } from "react-icons/md";
import { useDispatch } from 'react-redux';
import { Decrementqty, Incrementqty, RemoveItem } from '../redux/CartSlice';

function Cards2({ name, id, price, image, qty }) {
    let dispatch = useDispatch()
    return (
        <div className='w-full h-[120px]  p-2  shadow-lg flex justify-between'>
            <div className='w-[70%] h-full  flex gap-5 '>
                <div className='w-[60%] h-full overflow-hidden'>
                    <img src={image} className='object-cover rounded-lg overflow-hidden' />
                </div>
                <div className='w[40%] h-full flex flex-col gap-3'>
                    <div className='text-lg text-gray-600 font-bold'>{name}</div>
                    <div className='w-[110px] h-[50px]  flex  rounded-lg overflow-hidden shadow-lg font-bold border-2 border-green-500 text-xl'>
                        <button className='w-[30%] h-full S flex justify-center items-center text-green-500 hover:bg-gray-300' onClick={() => qty > 1 ? dispatch(Decrementqty(id)) : 1}>-</button>
                        <span className='w-[40%] h-full bg-slate-200 flex justify-center items-center text-green-500'>{qty}</span>
                        <button className='w-[30%] h-full bg-white flex justify-center items-center text-green-500 hover:bg-gray-300' onClick={() => dispatch(Incrementqty(id))}>+</button>
                    </div>
                </div>
            </div>
            <div className='flex flex-col justify-start items-end gap-6'>
                <span className='text-xl text-green-500 font-bold' > Rs{price}/-</span>
                <MdDeleteForever className='w-[30px] h-[30px] text-red-400 cursor-pointer' onClick={() => dispatch(RemoveItem(id))} />
            </div>
        </div>
    )
}

export default Cards2