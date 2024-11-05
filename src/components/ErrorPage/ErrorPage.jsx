import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const ErrorPage = () => {
    const navigate = useNavigate()
    useEffect(()=>{
        document.title = 'Error Page | Gadget Heaven'
      },[])
      
    return (
        <div>
            <h1>this is error page</h1>
            <button className="bg-green-400" onClick={()=>navigate(`/`)}>back to home page</button>
        </div>
    );
};

export default ErrorPage;