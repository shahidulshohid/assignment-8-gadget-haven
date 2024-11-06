import bannerImg from "../../assets/banner.jpg";
import { Link } from "react-router-dom";
const Banner = () => {
  return (
    <div>
      <div className="bg-[#9538E2] rounded-b-xl min-h-96 pt-5">
        <div className=" text-center">
          {/* <div className=""> */}
            <h1 className="text-2xl md:text-4xl font-bold text-white">
              Upgrade Your Tech Accessorize with <br /> Gadget Heaven
              Accessories
            </h1>
            <p className="py-4 text-sm text-gray-200">
              Explore the latest gadgets that will take your experience to
              the next level. From smart devices to <br /> the coolest
              accessories, we have it all!
            </p>
            <Link to='/dashboard'><button className="btn rounded-full text-sm md:text-xl md:font-semibold bg-white text-[#9538E2]">
              Shop Now
            </button></Link>
          {/* </div> */}
        </div>
      </div>
      <div className="flex justify-center relative -top-36 -mb-28">
        <img className="w-4/5 max-h-96 object-fit rounded-2xl border p-5 backdrop-blur-3xl" src={bannerImg} alt="" />
      </div>
    </div>
  );
};

export default Banner;
