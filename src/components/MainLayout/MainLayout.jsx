import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { getAllFavorites, getAllWishlist} from "../../Utilies/Utilies";
const MainLayout = () => {
    const [countCard, setCountCard] = useState([])
    const [countCard2, setCountCard2] = useState([])

    useEffect(()=>{
        const addCountCard = getAllFavorites()
        setCountCard(addCountCard)
    }, [])
    useEffect(()=>{
        const addCountCard2 = getAllWishlist()
        setCountCard2(addCountCard2)
    }, [])

    return (
        <div>
            <Navbar countCard={countCard} countCard2={countCard2}></Navbar>
            <div className="w-11/12 mx-auto">
            <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default MainLayout;