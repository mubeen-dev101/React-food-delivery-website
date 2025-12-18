import { TiThSmall } from "react-icons/ti";
import { MdFreeBreakfast } from "react-icons/md";
import { TbSoupFilled } from "react-icons/tb";
import { CiBowlNoodles } from "react-icons/ci";
import { FaBowlFood } from "react-icons/fa6";
import { FaPizzaSlice } from "react-icons/fa6";
import { FaHamburger } from "react-icons/fa";
const categories = [
    {
        id: 1,
        name: "All",
        Image: <TiThSmall className="w-[60px] h-[60px] text-green-600" />,
    },
    {
        id: 2,
        name: "breakfast",
        Image: <MdFreeBreakfast className="w-[60px] h-[60px] text-green-600" />,

    },
    {
        id: 3,
        name: "soups",
        Image: <TbSoupFilled className="w-[60px] h-[60px] text-green-600" />,

    },
    {
        id: 4,
        name: "pasta",
        Image: <CiBowlNoodles className="w-[60px] h-[60px] text-green-600" />,

    },
    {
        id: 5,
        name: "main_course",
        Image: <FaBowlFood className="w-[60px] h-[60px] text-green-600" />,

    },
    {
        id: 6,
        name: "pizza",
        Image: <FaPizzaSlice className="w-[60px] h-[60px] text-green-600" />,

    },
    {
        id: 7,
        name: "burger",
        Image: <FaHamburger className="w-[60px] h-[60px] text-green-600" />,

    },

]

export default categories;