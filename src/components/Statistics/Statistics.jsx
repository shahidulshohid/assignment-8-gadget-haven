import { useEffect } from "react";

const Statistics = () => {
    useEffect(()=>{
        document.title = 'Statistics | Gadget Heaven'
      },[])

    return (
        <div className="bg-[#9538E2]">
            <h1>statistics page</h1>
        </div>
    );
};

export default Statistics;