
/* eslint-disable react/prop-types */
import { IoMdClose } from "react-icons/io";
const SingleWishlist = ({item, handleRemoveWishlist}) => {
    return (
        <div className="flex justify-between bg-base-200 rounded-xl my-4 p-3">
            <div className="md:flex items-center gap-5">
            <div>
                <img className="w-[200px] h-[100px] rounded-xl" src={item.product_image} alt="" />
            </div>
            <div>
            <h1 className="text-xl font-semibold">{item.product_title}</h1>
            <p className="text-lg text-gray-400">{item.description}</p>
            <p className="text-xl text-gray-700">Price: ${item.price}</p>
            </div>
        </div>
        <div onClick={()=>handleRemoveWishlist(item.product_id)} className="border-2 border-red-500 w-6 h-6 rounded-full text-red-600 flex justify-center items-center mr-10">
        <IoMdClose />
        </div>
        </div>
    );
};

export default SingleWishlist;