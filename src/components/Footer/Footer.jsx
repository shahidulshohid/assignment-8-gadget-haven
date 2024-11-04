const Footer = () => {
  return (
    <div>
      <div className="flex flex-col items-center my-8">
        <h1 className="text-3xl font-bold mb-2">Gadget Heaven</h1>
        <p className="text-sm text-gray-500">Leading the way in cutting-edge technology and innovation</p>
      </div>
      <div className="border"></div>
      <div className="w-1/2 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <div className="text-center my-4">
          <h3 className="text-xl font-bold mb-3">Services</h3>
          <p className="text-lg text-gray-500 mb-1">Product Support</p>
          <p className="text-lg text-gray-500 mb-1">Order Tracking</p>
          <p className="text-lg text-gray-500 mb-1">Shipping & Delivery</p>
             <p className="text-lg text-gray-500 mb-1">Returns</p>
        </div>
        <div className="text-center my-4">
          <h3 className="text-xl font-bold mb-3">Services</h3>
          <p className="text-lg text-gray-500 mb-1">About Us</p>
          <p className="text-lg text-gray-500 mb-1">Careers</p>
             <p className="text-lg text-gray-500 mb-1">Contact</p>
        </div>
        <div className="text-center my-4">
          <h3 className="text-xl font-bold mb-3">Services</h3>
          <p className="text-lg text-gray-500 mb-1">Terms of Service</p>
          <p className="text-lg text-gray-500 mb-1">Privacy Policy</p>
          <p className="text-lg text-gray-500 mb-1">Cookie Policy</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
