import React, { useContext,useEffect } from 'react'
import { productContext } from '../Context/Context'
import CardCom from '../Card/Card'
import Banner from '../Banner/Banner'
const Grocery = () => {
    const {dataApi,setShowNavBar,showNavBar} = useContext(productContext)
    // console.log(test)
    const GroceryItemOnly = dataApi.filter((each)=>each.category === 'groceries')
    useEffect(()=>{
           setShowNavBar(true)
        },[showNavBar,setShowNavBar])
  return (
    <div>
        <Banner data={GroceryItemOnly}/>
      <h3 className='text-center'>Grocery</h3>
      <p className='text-center'>Our Grocery</p>
      <ul className='row'>
        {dataApi.filter((each)=>each.category ==="groceries").map((each,i)=>
        <CardCom title={each.title} des={each.desciption} img={each.images[0]} category={each.category} id={each.id} key={i}/>
        )}
      </ul>
    </div>
  )
}

export default Grocery
