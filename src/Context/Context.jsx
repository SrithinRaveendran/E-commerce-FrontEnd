

import React, { createContext, useState,useEffect } from 'react'
import ProductApi from '../Api/ProductApi'
const  productContext = createContext()

const Context = ({children}) => {
    const [dataApi, setDataapi] = useState([])
    const[detailItem,setDetailItem] = useState()
    const [showNavBar,setShowNavBar] = useState(true)
     
    // const  functionApiCall= async()=>{
    //         await ProductApi()
    // }

    // functionApiCall()

    const HereApi = async () => {
            try {
                const datahere = await fetch("https://dummyjson.com/products").then((res) => res.json())
                console.log(datahere);
                setDataapi(datahere.products)
    
            }
            catch (e) {
                console.log(e.message)
            }
        }
        
        useEffect(() => {
            HereApi()
            
        }, [])
        
       
        // HereApi()
        // useEffect(()=>{
        //    ProductApi()
        // },[])
        
        
    
    return (
      
            <productContext.Provider value={{ dataApi, setDataapi ,detailItem,setDetailItem,showNavBar,setShowNavBar }}>
               {children}
            </productContext.Provider>

        
    )
}

export default Context
export  {productContext} 

