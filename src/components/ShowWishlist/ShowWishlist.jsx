import { useEffect, useState } from "react";
import {getAllWishlist, removeWishlist} from '../../Utilies/Utilies'
import SingleWishlist from "../SingleWishlist/SingleWishlist";
const ShowWishlist = () => {
    const [wishList, setWishlist] = useState([])

    useEffect(()=>{
        const wishlistData = getAllWishlist()
        setWishlist(wishlistData)
    }, [])
    
    const handleRemoveWishlist = id =>{
        removeWishlist(id)
        const wishlistData = getAllWishlist()
        setWishlist(wishlistData)
      }

    return (
        <div>
        <h3 className="text-2xl font-semibold mt-6">WishList</h3>
            {
                wishList.map(item => <SingleWishlist key={item.product_id} item={item} handleRemoveWishlist={handleRemoveWishlist}></SingleWishlist>)  
            }
        </div>
    );
};

export default ShowWishlist;