import React, { useState } from "react"
import Nav from "../component/Nav"
import categories from "../Category";
import Cards from "../component/Cards";
import { food_items } from "../food";
import { useContext } from "react";
import { dataContext } from "../context/UserContext";
import { IoIosRemoveCircle } from "react-icons/io";
import Cards2 from "../component/Cards2";
import { useSelector } from "react-redux";
import { toast } from 'react-toastify';

function Home() {
    let { Cate, setCate, input, showCart, setshowCart } = useContext(dataContext)

    function filter(Category) {
        if (Category === "All") {
            setCate(food_items)
        } else {
            let newList = food_items.filter((item) => (item.food_category === Category))
            setCate(newList)
        }
    }

    let items = useSelector(state => state.Cart)

    let subtotal = items.reduce((total, item) => total + item.qty * item.price, 0);
    let deliveryfee = 20;
    let taxes = subtotal * 0.5 / 100;
    let total = Math.floor(subtotal + deliveryfee + taxes)

    return (
        <div className="bg-slate-200 w-full min-h-screen">
            <Nav />
            {!input ?
                <div className="flex flex-wrap justify-center items-center gap-5 w-full">
                    {categories.map((item) => {
                        return <div className="w-[140px] h-[150px] bg-white flex flex-col items-start gap-5 p-5 justify-start
                    text-[20px] font-semibold text-gray-600 rounded-bl-lg shadow-xl hover:bg-green-200 cursor-pointer transition-all duration-200
                     "onClick={() => filter(item.name)}>
                            {item.Image}
                            {item.name}
                        </div>
                    })}

                </div> : null
            }
            <div className="w-ful flex flex-wrap gap-5 px-5 justify-center items-center pt-8 pb-8">
                {Cate.length > 1 ? Cate.map((item) => (
                    <Cards name={item.food_name}
                        image={item.food_image}
                        price={item.price}
                        id={item.id} type={item.food_type}
                    />

                ))
                    :
                    <div className="text-green-500 text-3xl font-bold pt-8 ">No Dish Found</div>
                }
            </div>

            <div className={` w-full md:w-[40vw] h-full fixed top-0 right-0 bg-white shadow-xl p-6  transition-all duration-500  flex flex-col items-center overflow-auto ${showCart ? "translate-x-0" : "translate-x-full"}`} >
                <header className="w-full flex justify-between items-center ">
                    <span className="text-green-400 text-[18px] font-bold">Order Items</span>
                    <IoIosRemoveCircle className="w-6 h-6 text-red-400 text-[18px] font-bold cursor-pointer hover:text-red-950" onClick={() => {
                        setshowCart(false)
                    }} />
                </header>
                {items.length > 0 ?
                    <>
                        <div className="w-full mt-8 flex flex-col gap-5 ">
                            {items.map((item) => {
                                return (
                                    <Cards2 name={item.name}
                                        price={item.price}
                                        image={item.image}
                                        id={item.id}
                                        qty={item.qty}

                                    />
                                );
                            })}
                        </div>
                        <div className="w-full border-t-2 border-b-2 border-gray-400 mt-7 flex flex-col gap-2 p-8">
                            <div className="w-full flex justify-between items-center">
                                <span className="text-lg text-gray-600 font-bold">SubTotal</span>
                                <span className="text-green-500 text-lg font-bold">Rs{subtotal}/-</span>
                            </div>
                            <div className="w-full flex justify-between items-center">
                                <span className="text-lg text-gray-600 font-bold">Delivery Fee</span>
                                <span className="text-green-500 text-lg font-bold">Rs{deliveryfee}/-</span>
                            </div>
                            <div className="w-full flex justify-between items-center">
                                <span className="text-lg text-gray-600 font-bold">Taxes</span>
                                <span className="text-green-500 text-lg font-bold">Rs{taxes}/-</span>
                            </div>
                        </div>
                        <div className="w-full flex justify-between items-center p-5">
                            <span className="text-2xl text-gray-600 font-bold">Total</span>
                            <span className="text-green-500 text-lg font-bold">Rs{total}/-</span>
                        </div>
                        <button className='w-[80%] p-3 bg-green-500 rounded-lg  text-white  hover:bg-green-300 transition-all' onClick={() => toast.success("Order Placed..")}>Place For Order</button>
                    </>
                    : <div className="w-full text-green-500 font-bold items-center flex justify-center flex-col pt-60 text-2xl">Empty Cart </div>}
            </div>
        </div>
    )
}

export default Home;