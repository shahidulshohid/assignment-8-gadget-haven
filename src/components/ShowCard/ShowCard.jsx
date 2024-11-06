import SingleProduct from "../SingleProduct/SingleProduct";
import { getAllFavorites, removeFavorite } from "../../Utilies/Utilies";
import { useEffect, useState } from "react";
import modalImg from '../../assets/Group.png'
import { useNavigate } from "react-router-dom";

const ShowCard = () => {
  const [showModal, setShowModal] = useState(false)
  const navigate = useNavigate()
  const [product, setProduct] = useState([]);

  useEffect(()=>{
    const loadData = getAllFavorites();
    setProduct(loadData)
  }, [])


  // useEffect(()=> {
  //   const data = getAllFavorites()
  //   data.reduce((a, b)=> console.log(a, b), 0)
  // }, [])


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

  const closeModal = ()=> {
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
      <p className="text-sm font-semibold mb-4 text-gray-500">Thanks for purchasing. <br/> Total:1542.96</p>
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
          <h3 className="text-xl font-bold">Total Cost: 1512</h3>
          <button onClick={()=>handleSorted()} className="border border-orange-600 px-2 py-1 rounded-full text-xl text-[#9538E2]">Sort by Price</button>
          <button onClick={()=>{setShowModal(true), handleRemove(product.product_id)}} className="bg-[#9538E2] py-2 px-3 rounded-full text-white">Purchase</button>
        </div>
      </div>
      {
        product.map(item => <SingleProduct key={item.product_id} item={item}></SingleProduct>)
      }
    </div>
  );
};

export default ShowCard;
