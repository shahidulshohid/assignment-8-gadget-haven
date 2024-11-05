/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
const Card = ({ product }) => {
    const {product_image, product_title, price, product_id} = product || {}
  return (
    <div className="card bg-base-100 shadow-xl py-6 border px-5">
      <figure>
        <img className="w-full h-[300px]"
          src={product_image}
          alt="gadget"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title text-2xl font-semibold">{product_title}</h2>
        <p className="text-[#09080F99] text-xl font-semibold">Price: {price}</p>
        <div className="card-actions justify-start">
          <Link to={`/card/${product_id}`}><button className="bt border border-yellow-600 p-2 rounded-full my-2 text-xl font-semibold text-[#9538E2]">View Details</button></Link>
        </div>
      </div>
    </div>
  );
};

export default Card;
