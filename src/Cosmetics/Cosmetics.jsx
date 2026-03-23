import React from 'react'
import { productContext } from '../Context/Context'
import { useContext } from 'react'
import CardCom from '../Card/Card'
import Banner from '../Banner/Banner'
import { useEffect } from 'react'

const Cosmetics = () => {
    const {dataApi,setShowNavBar,showNavBar} = useContext(productContext)
    console.log(dataApi)
    useEffect(()=>{
               setShowNavBar(true)
            },[showNavBar,setShowNavBar])
    const BeautyItemOnly = dataApi.filter((each)=>each.category === 'beauty')
  return (
    <div>
        <Banner data={BeautyItemOnly}/>
      <h3 className='text-center'>Cosmetics</h3>
      <ul className='row'>
      {dataApi.filter((each)=>each.category==="beauty").map((each,i)=>(
        <CardCom title={each.title} des={each.desciption} img={each.images[0]} category={each.category} id={each.id} key={i}/>
      ))}
      </ul>
    </div>
  )
}

export default Cosmetics
