import SingleProduct from "../SingleProduct/SingleProduct";
import { getAllFavorites, removeFavorite } from "../../Utilies/Utilies";
import { useContext, useEffect, useState } from "react";
import modalImg from '../../assets/Group.png'
import { useNavigate } from "react-router-dom";
import { FaSortAmountUp } from "react-icons/fa";
import { MyContext } from "../MainLayout/MainLayout";

const ShowCard = () => {
  const [showModal, setShowModal] = useState(false)
  const navigate = useNavigate()
  const [product, setProduct] = useState([]);

  useEffect(()=>{
    const loadData = getAllFavorites();
    setProduct(loadData)
  }, [])
  
  const handleRemove = id =>{
    removeFavorite(id)
    const loadData = getAllFavorites();
    setProduct(loadData)
  }

  const handleSorted = () => {
    const sortByBtn = getAllFavorites();
    const sorted = sortByBtn.sort((a, b)=>b.price - a.price)
    setProduct(sorted)
  }

  const {btn, func, balance, handleBalance} = useContext(MyContext)

  const closeModal = ()=> {
    handleBalance(0.00)
    setShowModal(false)
    navigate('/')
  }

  const MyModal = () => {
    return (
      <>
      <div onClick={closeModal} className="modal-wrapper"></div>
      <div className="modal-container bg-white rounded-xl text-center p-6">
      <div>
        <div className="flex justify-center">
        <img className="w-12 h-12" src={modalImg} alt="" />
        </div>
      <h3 className="my-3 text-2xl font-bold">Payment Successfully </h3>
      <p className="text-sm font-semibold mb-4 text-gray-500">Thanks for purchasing. <br/> Total:1250</p>
      <button onClick={closeModal} className="bg-gray-200 w-full rounded-full py-2 text-xl font-bold">Close</button>
      </div>
      </div>
      </>
    )
  }
  
  return (
    <div>
      
      {
        showModal && <MyModal/>
      }


      <div className="flex justify-between items-center my-6">
        <h3 className="text-xl font-bold">Cart</h3>
        <div className="md:flex items-center gap-4">
          <h3 className="text-xl font-bold">Total Cost: ${balance}</h3>
          <button onClick={()=>handleSorted()} className="flex items-center gap-1 border border-orange-600 px-2 py-1 rounded-full text-xl text-[#9538E2]"><p>Sort by Price </p><FaSortAmountUp /></button>
          <button disabled={btn} onClick={()=>{setShowModal(true), handleRemove(product.product_id), func(true)}} className="bg-gray-200 py-2 px-3 rounded-full text-gray-500 font-bold border border-orange-700">Purchase</button>
        </div>
      </div>
      {
        product.map(item => <SingleProduct key={item.product_id} item={item}></SingleProduct>)
      }
    </div>
  );
};

export default ShowCard;
