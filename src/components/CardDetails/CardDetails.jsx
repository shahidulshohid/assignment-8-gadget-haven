import { CiShoppingCart, CiHeart } from "react-icons/ci";
import { useContext, useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router-dom";
import { addFavorite, addWishlist } from "../../Utilies/Utilies";
import { MyContext } from "../MainLayout/MainLayout";

const CardDetails = () => {
  const {func, handleBalance} = useContext(MyContext)
  const { id } = useParams();
  const data = useLoaderData();
  const [cardData, setCardData] = useState({});
  const [wishListData, setWishListData] = useState({});

  useEffect(() => {
    const singleData = data.find((card) => card.product_id == id);
    setCardData(singleData);
  }, [data, id]);
  const handleFavorite = product => {
    addFavorite(product)
  }

  useEffect(() => {
    document.title = 'Card Details | Gadget Heaven'
    const allData = data.find((card) => card.product_id == id);
    setWishListData(allData);
  }, [data, id]);
  const handleWishList = product => {
    addWishlist(product)
  }
  return (
    <div>
        <div className="bg-[#9538E2] pb-36">
      <div className="flex flex-col items-center text-center py-6">
        <h3 className="text-3xl font-bold text-white">Product Details</h3>
        <p className="py-4 text-sm text-gray-200">
          Explore the latest gadgets that will take your experience to the next
          level. From smart devices to <br /> the coolest accessories, we have
          it all!
        </p>
      </div>
    </div>
    <div className="lg:flex bg-gray-100 gap-6 w-4/6 mx-auto min-h-96 p-6 rounded-xl -mt-40 ">
        <div>
          <img className="w-full h-[480px] rounded-xl"
            src={cardData.product_image}
            alt=""
          />
        </div>
        <div>
          <h2 className="text-2xl mb-3 font-bold text-[#09080F]">{cardData.product_title}</h2>
          <p className="text-xl font-bold text-[#09080FCC]">Price: ${cardData.price}</p>
          <button className="border bg-[#309C081A] text-[#2f9c08a7] py-2 px-3 my-3 rounded-full">In Stock</button>
          <p className="text-lg text-gray-400">{cardData.description}</p>
          <h3 className="text-xl font-semibold my-2">Specifications:</h3>
          <ul>
            {cardData.specifications?.map((spec, index) => (
              <li className="text-lg text-gray-400" key={index}>{spec}</li>
            ))}
          </ul>
          <h4 className="text-xl font-semibold my-2">Rating</h4>
          <div className="flex gap-3 my-2 items-center">
            <div className="rating">
              <input
                type="radio"
                name="rating-2"
                className="mask mask-star-2 bg-orange-400"
              />
              <input
                type="radio"
                name="rating-2"
                className="mask mask-star-2 bg-orange-400"
                defaultChecked
              />
              <input
                type="radio"
                name="rating-2"
                className="mask mask-star-2 bg-orange-400"
                defaultChecked
              />
              <input
                type="radio"
                name="rating-2"
                className="mask mask-star-2 bg-orange-400"
                defaultChecked
              />
              <input
                type="radio"
                name="rating-2"
                className="mask mask-star-2 bg-gray-300"
                defaultChecked
              />
            </div>
            <p className="p-2 bg-gray-200 rounded-full">{cardData.rating}</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex bg-[#9538E2] px-2 md:px-4 py-1 md:py-2 rounded-full items-center md:gap-2">
              <button onClick={()=> {handleFavorite(cardData), func(false), handleBalance(1250)}} className="text-white text:sm lg:text-xl font-semibold">Add To Card</button>
                <CiShoppingCart className='text-white' size={20} />
            </div>
            <div onClick={()=> handleWishList(wishListData)} className="border-2 rounded-full w-10 h-10 flex justify-center items-center bg-white">
              <CiHeart size={20} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardDetails;
