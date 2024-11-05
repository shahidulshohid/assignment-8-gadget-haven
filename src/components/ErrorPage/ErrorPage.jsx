import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import errorImg from '../../assets/error.webp'

const ErrorPage = () => {
    const navigate = useNavigate()
    useEffect(()=>{
        document.title = 'Error Page | Gadget Heaven'
      },[])
      
    return (
        <div className="flex flex-col justify-center items-center mt-32">
            <div>
                <img src={errorImg} alt="" />
            </div>
            <h2 className="text-4xl">Page not found</h2>
            <p className="text-2xl my-4">Status: 404</p>
            <button className="bg-green-600 px-5 py-2 text-xl font-bold text-gray-900 rounded-full" onClick={()=>navigate(`/`)}>Back Home</button>
        </div>
    );
};

export default ErrorPage;