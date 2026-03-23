import './index.css'
import React, { useContext, useEffect } from 'react'
import { productContext } from '../Context/Context'
import { useParams } from 'react-router-dom'
const DetailPage = () => {
    const { dataApi,setShowNavBar,showNavBar } = useContext(productContext)
    
    const { id } = useParams()
    console.log(id)

    const needitem = dataApi.filter((each) => each.id == id)
    console.log(needitem)
    
    useEffect(()=>{
      setShowNavBar(false)
    },[showNavBar,setShowNavBar])
     
    
    return (
        <div>

            {/* <p>{detailItem}</p>
            <p>{needitem[0].title}</p> */}
            <div className='d-flex flex-column align-items-center flex-md-row'>
                <div className='col-md-6 d-flex flex-column align-items-center justify-content-center' style={{ border: "0px solid black" }}>
                    {/* <h2>{needitem[0].title}</h2> */}
                    <img className='image-left-size'style={{ border: "2px solid black" }} src={needitem[0].images[0]} alt="images" />

                </div>

                <div className='col-md-6 d-flex flex-column align-items-center justify-content-center' style={{ border: "0px solid black" }}>
                    <div className='image-left-size' >
                    <h2>{needitem[0].title}</h2>
                    <p style={{fontWeight:"bold"}}>{needitem[0].description}</p>
                    <p><span style={{fontWeight:"bold"}}>Brand</span> : {needitem[0].brand}</p>
                    <p><span style={{fontWeight:"bold"}}>Category</span>  : {needitem[0].category}</p>
                    <p><span style={{fontWeight:"bold"}}>Warranty</span> : {needitem[0].warrantyInformation}</p>
                    <p><span style={{fontWeight:"bold"}}>Stock</span> : {needitem[0].availabilityStatus}</p>
                    <p><span style={{fontWeight:"bold"}}>Price</span>: {needitem[0].price}</p>
                    <button className='btn btn-primary'>Buy Now </button>
                    </div>

                </div>
            </div>

        </div>
    )
}

export default DetailPage
