import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import { Outlet } from "react-router-dom";
import { createContext, useEffect, useState } from "react";
import { getAllFavorites, getAllWishlist} from "../../Utilies/Utilies";
export const MyContext = createContext()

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
    
    //purchase btn disable
    const [btn, setBtn] = useState(false)
    const func = (param)=> {
        setBtn(param)
    }

    //main balance handle
    const [balance, setBalance] = useState(1250)
    const handleBalance = (value)=> {
        setBalance(value)
    }

    return (
        <div>
           <MyContext.Provider value={{func, btn, balance, handleBalance}}>
           <Navbar countCard={countCard} countCard2={countCard2}></Navbar>
            <div className="w-11/12 mx-auto">
            <Outlet></Outlet>
            </div>
            <Footer></Footer>
           </MyContext.Provider>
        </div>
    );
};

export default MainLayout;