import { CiShoppingCart, CiHeart } from "react-icons/ci";
import { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router-dom";

const CardDetails = () => {
  const { id } = useParams();
  const data = useLoaderData();
  const [cardData, setCardData] = useState({});

  useEffect(() => {
    const singleData = data.find((card) => card.product_id == id);
    setCardData(singleData);
  }, [data, id]);
  return (
    <div className="bg-[#9538E2] pb-24">
      <div className="flex flex-col items-center text-center py-6">
        <h3 className="text-3xl font-bold text-white">Product Details</h3>
        <p className="py-4 text-sm text-gray-200">
          Explore the latest gadgets that will take your experience to the next
          level. From smart devices to <br /> the coolest accessories, we have
          it all!
        </p>
      </div>
      <div className="flex bg-white">
        <div>
          <img
            className="w-[400px] h-[400px] object-fit"
            src={cardData.product_image}
            alt=""
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-[#09080F]">{cardData.product_title}</h2>
          <p className="text-xl font-bold text-[#09080FCC]">Price: ${cardData.price}</p>
          <button className="border bg-[#309C081A] text-[#2f9c0869] py-2 px-3  rounded-full">In Stock</button>
          <p className="text-lg text-gray-400">{cardData.description}</p>
          <h3>Specifications:</h3>
          <ul>
            {cardData.specifications?.map((spec, index) => (
              <li key={index}>{spec}</li>
            ))}
          </ul>
          <h4>Rating</h4>
          <div className="flex gap-3">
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
                className="mask mask-star-2 bg-orange-100"
                defaultChecked
              />
            </div>
            <p>{cardData.rating}</p>
          </div>
          <div className="flex">
            <div className="flex">
              <button>Add To Card</button>
              <div className="border rounded-full w-10 h-10 flex justify-center items-center bg-white">
                <CiShoppingCart size={20} />
              </div>
            </div>
            <div className="border rounded-full w-10 h-10 flex justify-center items-center bg-white">
              <CiHeart size={20} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardDetails;
