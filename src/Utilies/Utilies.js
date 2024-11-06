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


const removeFavorite = id => {
    const favorites = getAllFavorites()
    const remaining = favorites.filter(coffee => coffee.id !== id)
    localStorage.setItem('favorites', JSON.stringify(remaining))
    toast.success('Successfully removed!');
}


//remove a product from local storage

export {addFavorite, getAllFavorites, removeFavorite}


// for wishlist====================
//get all product from local storage
const getAllWishlist = ()=> {
    const all = localStorage.getItem('whishList')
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
    const favorites = getAllWishlist()
    const isExist = favorites.find(item => item.product_id === product.product_id)
    if(isExist) return toast.error('Product already Exist!');
    favorites.push(product)
    localStorage.setItem('whishList', JSON.stringify(favorites))
    toast.success('Successfully added!');
}


//remove a product from local storage
const removeWishlist = id => {
    const wishlistRemove = getAllFavorites()
    const remaining = wishlistRemove.filter(item => item.id !== id)
    localStorage.setItem('whishList', JSON.stringify(remaining))
    toast.success('Successfully removed!');
}

export {getAllWishlist, addWishlist, removeWishlist}