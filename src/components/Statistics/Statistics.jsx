import { useEffect } from "react";

const Statistics = () => {
  useEffect(() => {
    document.title = "Statistics | Gadget Heaven";
  }, []);

  return (
    <div className="bg-[#9538E2]">
      <div className="flex flex-col items-center text-center py-6">
        <h3 className="text-3xl font-bold text-white">Statistics</h3>
        <p className="py-4 text-sm text-gray-200">
          Explore the latest gadgets that will take your experience to the next
          level. From smart devices to <br /> the coolest accessories, we have
          it all!
        </p>
      </div>
    </div>
  );
};

export default Statistics;
