import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import errorImg from '../../assets/error.webp'

const ErrorPage = () => {
    const navigate = useNavigate()
    useEffect(()=>{
        document.title = 'Error Page | Gadget Heaven'
      },[])
      
    return (
        <div className="flex flex-col justify-center items-center mt-32 text-center">
            <div>
                <img src={errorImg} alt="" />
            </div>
            <h2 className="text-4xl">Page not found</h2>
            <p className="text-2xl my-4">Status: 404</p>
            <button className="bg-[#9538E2] px-5 py-2 text-xl font-bold text-white rounded-full" onClick={()=>navigate(`/`)}>Back Home</button>
        </div>
    );
};

export default ErrorPage;