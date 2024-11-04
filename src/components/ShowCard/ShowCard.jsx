import SingleProduct from "../SingleProduct/SingleProduct";
import { getAllFavorites } from "../../Utilies/Utilies";
import { useEffect, useState } from "react";

// eslint-disable-next-line no-unused-vars
const ShowCard = () => {
  const [product, setProduct] = useState([]);
  useEffect(() => {
    const favorites = getAllFavorites();
    setProduct(favorites);
  }, []);
  return (
    <div>
      <div className="flex justify-between items-center my-6">
        <h3 className="text-xl font-bold">Cart</h3>
        <div className="md:flex items-center gap-4">
          <h3 className="text-xl font-bold">Total Cost: 5000</h3>
          <button className="border border-orange-600 px-2 py-1 rounded-full text-xl text-[#9538E2]">Sort by Price</button>
          <button className="bg-[#9538E2] py-2 px-3 rounded-full text-white">Purchase</button>
        </div>
      </div>
      {
        product.map(item => <SingleProduct key={item.product_id} item={item}></SingleProduct>)
      }
    </div>
  );
};

export default ShowCard;
