import React, { useEffect, useState } from 'react';
import { addToDb, deleteShoppingCart} from '../../utilities/fakedb';
import Cart from '../Cart/Cart';
import Product from '../Product/Product';
import './Shop.css';
import { Link, useLoaderData } from 'react-router-dom';

const Shop = () => {
    const [products, setProducts] = useState([]);
    const item = useLoaderData();
    const [cart, setCart] = useState(item)
    const [count,setCount] = useState(0);
    const [itemPerPage,setItemPerPage] = useState(10);
    const [currentPage,setCurrentPage] = useState(0);

    const numberOfPage = Math.ceil(count/itemPerPage);
    // const pages = [];
    // for(let i =0; i<numberOfPage; i++){
    //     pages.push(i);
    // }
    // console.log(pages);

    const pages = [...Array(numberOfPage).keys()]

    useEffect(()=>{
        fetch('http://localhost:5000/productsCount')
        .then(res=> res.json())
        .then(data=>
            setCount(data.count))
    },[])

    useEffect(() => {
        fetch(`http://localhost:5000/products?page=${currentPage}&size=${itemPerPage}`)
            .then(res => res.json())
            .then(data => setProducts(data))
    }, [currentPage,itemPerPage]);


    return <div className='shop-container'></div>;
};
export default Shop;