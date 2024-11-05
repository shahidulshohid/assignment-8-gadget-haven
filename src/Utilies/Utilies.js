import toast from "react-hot-toast";

//get all product from local storage
const getAllFavorites = ()=> {
    const all = localStorage.getItem('favorites')
    if(all){
        const favorites =JSON.parse(all)
        return favorites
    }
    else{
        return []
    }
}



// add a product to local storage
const addFavorite = product => {
    const favorites = getAllFavorites()
    const isExist = favorites.find(item => item.product_id === product.product_id)
    if(isExist) return toast.error('Product already Exist!');
    favorites.push(product)
    localStorage.setItem('favorites', JSON.stringify(favorites))
    toast.success('Successfully added!');
}


//remove a product from local storage

export {addFavorite, getAllFavorites}


// for wishlist====================


//get all product from local storage
const getAllWishlist = ()=> {
    const all = localStorage.getItem('favorites')
    if(all){
        const favorites =JSON.parse(all)
        return favorites
    }
    else{
        return []
    }
}



// add a product to local storage
const addWishlist = product => {
    const favorites = getAllFavorites()
    const isExist = favorites.find(item => item.product_id === product.product_id)
    if(isExist) return toast.error('Product already Exist!');
    favorites.push(product)
    localStorage.setItem('favorites', JSON.stringify(favorites))
    toast.success('Successfully added!');
}


//remove a product from local storage

export {getAllWishlist, addWishlist}