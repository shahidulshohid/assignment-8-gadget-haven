import { Outlet, useLoaderData } from "react-router-dom";
import Banner from "../Banner/Banner";
import Categories from "../Categories/Categories";
import { useEffect } from "react";

const Home = () => {
    const categories = useLoaderData()
    useEffect(()=>{
        document.title = 'Gadget | Gadget Heaven'
      },[])

    return (
        <div>
            <Banner></Banner>
                <div>
                    <h1 className="text-center text-4xl font-bold text-[#0B0B0B] my-12">Explore Cutting-Edge Gadgets</h1>
                </div>
            <div className="grid grid-cols-1 md:grid-cols-4 md:gap-6">
            <Categories categories={categories}></Categories>
            <div className="col-span-3">
            <Outlet></Outlet>
            </div>
            </div>
        </div>
    );
};

export default Home;