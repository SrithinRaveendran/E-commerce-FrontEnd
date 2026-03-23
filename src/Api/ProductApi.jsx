import React, { useContext, useEffect } from 'react'
import { productContext } from '../Context/Context'

const ProductApi = () => {
    const { setDataapi } = useContext(productContext)

    //  const data = fetch("https://dummyjson.com/products").then((res)=>res.json())
    //  setDataapi(data.products)
    //  console.log("from api folder",data)


       useEffect(() => {
        const HereApi = async () => {
            try {
                const res = await fetch("https://dummyjson.com/products");
                const data = await res.json();

                setDataapi(data.products);
            } catch (e) {
                console.log(e.message);
            }
        };

        HereApi();
    }, []);

    // HereApi()

}





export default ProductApi
