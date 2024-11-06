import { useEffect } from "react";

const Statistics = () => {
  useEffect(() => {
    document.title = "Statistics | Gadget Heaven";
  }, []);

  return (
    <div>
      <div className="bg-[#9538E2]">
        <div className="flex flex-col items-center text-center py-6">
          <h3 className="text-3xl font-bold text-white">Statistics</h3>
          <p className="py-4 text-sm text-gray-200">
            Explore the latest gadgets that will take your experience to the
            next level. From smart devices to <br /> the coolest accessories, we
            have it all!
          </p>
        </div>
      </div>
      <div className="text-3xl text-black font-semibold my-6 text-left">
        <h3>Statistics</h3>
      </div>
      <div>
        <h1 className="text-7xl text-center font-bold text-[#9538E2] mb-12">
          No Data  to Show Statistics
        </h1>
      </div>
    </div>
  );
};

export default Statistics;
