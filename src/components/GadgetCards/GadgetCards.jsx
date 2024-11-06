import { useLoaderData, useParams } from "react-router-dom";
import Card from "../Card/Card";
import { useEffect, useState } from "react";

const GadgetCarts = () => {
  const { category } = useParams();
  const data = useLoaderData();
  const [gadgets, setGadgets] = useState([]);

  useEffect(() => {
    if (category) {
      const filteredByCategory = data.filter(
        (gadget) => gadget.category === category
      );
      setGadgets(filteredByCategory);
    } else {
      setGadgets(data.slice(0, 6));
    }
  }, [data, category]);

  
  return (
    <>
    {
        category === 'All Product' && <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         { data.map(product => <Card key={product.product_id} product={product}></Card>)}
        </div>
      }
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {gadgets.map((product) => (
          <Card key={product.product_id} product={product}></Card>
        ))}
      </div>
      {
        category === 'Power Banks' && <h1 className="text-7xl text-[#9538E2] font-bold text-center mt-20">Data not Found</h1>
      }
    </>
  );
};

export default GadgetCarts;
