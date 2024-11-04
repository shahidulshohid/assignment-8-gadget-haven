const Dashboard = () => {
  return (
    <div className="bg-[#9538E2]">
      <div className="flex flex-col items-center text-center py-6">
        <h3 className="text-3xl font-bold text-white">Dashboard</h3>
        <p className="py-4 text-sm text-gray-200">
          Explore the latest gadgets that will take your experience to the next
          level. From smart devices to <br /> the coolest accessories, we have
          it all!
        </p>
        <div className="flex gap-6">
          <button className="bg-white px-8 py-2 rounded-full text-xl font-semibold text-[#9538E2]">Cart</button>
          <button className="bg-white px-8 py-2 rounded-full text-xl font-semibold text-[#9538E2]">Wishlist</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
