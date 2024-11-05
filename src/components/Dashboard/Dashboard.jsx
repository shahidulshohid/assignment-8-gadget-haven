import {useEffect, useState } from "react";
import ShowCard from "../ShowCard/ShowCard";
import ShowWishlist from "../ShowWishlist/ShowWishlist";
const Dashboard = () => {
  const [toggle, setToggle] = useState(true)
  const handelToggle = toggle => {
    setToggle(toggle)
  }

  useEffect(()=>{
    document.title = 'Dashboard | Gadget Heaven'
  },[])

  return (
    <>
      <div className="bg-[#9538E2]">
        <div className="flex flex-col items-center text-center py-6">
          <h3 className="text-3xl font-bold text-white">Dashboard</h3>
          <p className="py-4 text-sm text-gray-200">
            Explore the latest gadgets that will take your experience to the
            next level. From smart devices to <br /> the coolest accessories, we
            have it all!
          </p>
          <div className="flex gap-6">
            <button onClick={()=>handelToggle(true)} className="bg-white px-8 py-2 rounded-full text-xl font-semibold text-[#9538E2]">
              Cart
            </button>
            <button onClick={()=>handelToggle(false)} className="bg-white px-8 py-2 rounded-full text-xl font-semibold text-[#9538E2]">
              Wishlist
            </button>
          </div>
        </div>
      </div>
      {
        toggle ? <ShowCard></ShowCard> : <ShowWishlist></ShowWishlist>
      }
    </>
  );
};

export default Dashboard;
