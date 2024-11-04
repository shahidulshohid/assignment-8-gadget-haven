/* eslint-disable react/prop-types */
import { NavLink } from "react-router-dom";

const Categories = ({categories}) => {
    return (
        <div className="col-span-1 flex flex-col text-center bg-base-100 shadow-xl rounded-xl my-6 md:my-0 px-5 py-6 border">
            {/* <NavLink className={`bg-gray-200 my-2 py-2 rounded-full text-xl text-gray-600 ${({isActive})=> isActive ? 'active' : ''}`}>All Product</NavLink> */}
        {
            categories.map(category => (
                <NavLink key={category.category} to={`/category/${category.category}`} className={`bg-gray-200 my-2 py-2 rounded-full text-xl text-gray-600 ${({isActive})=> isActive ? 'active' : 'inActive'}`}>
          {category.category}
        </NavLink>
            ))
        }
      </div>
    );
};

export default Categories;