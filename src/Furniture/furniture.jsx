import React, { useContext, useEffect } from 'react'

import { productContext } from '../Context/Context'
// import {axios} from 'axios'

import ProductApi from '../Api/ProductApi'

import CardCom from '../Card/Card'
import Banner from '../Banner/Banner'


const Furniture = () => {
    const { dataApi, setDataapi,setShowNavBar,showNavBar } = useContext(productContext)
    console.log(dataApi, setDataapi)

    // useEffect(()=>{
    //      const apiFunCall = ()=>{
    //           ProductApi()
    //      }

    //      apiFunCall()

    // },[])

    // const HereApi = async () => {
    //     try {
    //         const datahere = await fetch("https://dummyjson.com/products").then((res) => res.json())
    //         console.log(datahere);
    //         setDataapi(datahere.products)

    //     }
    //     catch (e) {
    //         console.log(e.message)
    //     }
    // }
    // useEffect(() => {
    //     HereApi()
    // }, [])
    
    useEffect(()=>{
       setShowNavBar(true)
    },[showNavBar,setShowNavBar])
    

    console.log(dataApi)
    const furnituteItemOnly = dataApi.filter((each) => each.category === 'furniture')

    


    return (
        <div >
            <Banner data={furnituteItemOnly} />
            <h3 className='text-center'> Furniture</h3>
            <h2 className='text-center'>Our Furniture Product</h2>
            <ul className='row'>
                {furnituteItemOnly.map((each,i) =>
                    <CardCom title={each.title} des={each.desciption} img={each.images[0]} id={each.id} category={each.category}key={i}/>
                )}
            </ul>
        </div>
    )
}

export default Furniture
