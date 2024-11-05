import {getAllWishlist} from '../../Utilies/Utilies'
const ShowWishlist = () => {
    const data = getAllWishlist()
    console.log(data)
    return (
        <div>
            <h1>showWishlist</h1>
        </div>
    );
};

export default ShowWishlist;