
import { useEffect } from "react";
const ContactPage = () => {
  
  useEffect(()=>{
    document.title = 'Contact Us | Gadget Heaven'
  },[])

  return (
    <div>
      <div className="bg-[#9538E2]">
        <div className="flex flex-col items-center text-center py-6">
          <h3 className="text-3xl font-bold text-white">Contact Us</h3>
          <p className="py-4 text-sm text-gray-200">
            Explore the latest gadgets that will take your experience to the
            next level. From smart devices to <br /> the coolest accessories, we
            have it all!
          </p>
        </div>
      </div>
      <div className="bg-gray-200 w-4/12 mx-auto mt-10 mb-14 p-8 rounded-xl">
        <from>
            <label className="text-xl font-semibold">Name:</label>
            <input className="w-full text-xm text-gray-600 px-3 py-3 rounded-xl mb-3 mt-2" type="text"  placeholder="Enter Your Name" /> <br />
            <label className="text-xl font-semibold">Email:</label>
            <input className="w-full text-xm text-gray-600 px-3 py-3 rounded-xl mb-3 mt-2" type="Email"  placeholder="Enter Your Email" /> <br />
            <label className="text-xl font-semibold">Phone:</label>
            <input className="w-full text-xm text-gray-600 px-3 py-3 rounded-xl mb-3 mt-2" type="number"  placeholder="Enter Your Number" /> <br />
            <label className="text-xl font-semibold">Message:</label>
            <textarea className="w-full text-xm text-gray-600 px-3 py-3 rounded-xl mb-3 mt-2" name="" id=""></textarea>
            <div className="text-right">
            <input className="bg-[#9538E2] py-3 px-4 rounded-xl text-xl font-semibold text-white" type="Submit" value='Submit' />
            </div>
        </from>
      </div>
    </div>
  );
};

export default ContactPage;
