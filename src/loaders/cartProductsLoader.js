import { getShoppingCart } from "../utilities/fakedb";

const cartProductsLoader = async () => {
     // if cart data is in database, you have to use async await
     const storedCart = getShoppingCart();
     const storedCartIds = Object.keys(storedCart);

    const loadedProducts = await fetch('http://localhost:5000/productsById',{
        method:'POST',
        headers:{
            'content-type':'application/json',
        },
        body:JSON.stringify(storedCartIds)
    });
    
    const products = await loadedProducts.json();


    return products;
}
export default cartProductsLoader;