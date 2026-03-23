// import React, { useEffect, useState } from 'react'
import './index.css'
import Spinner from 'react-bootstrap/Spinner';
const Banner = (prop) => {
    const { data } = prop
    // console.log(data.length)
    // console.log(data)
    // const [dataState, setDataState] = useState(false)
    const dataState = data && data.length > 0
    // const [randomNum, setrandomNum] = useState(1)


    // useEffect(() => {
    //     if (data && data.length === 0) {
    //         setDataState(false)
    //     } else {
    //         setDataState(true)
    //         console.log(data[0].images[0])
    //     }

    // }, [data]);
    


    
    // useEffect(() => {
    //     //const min = 1;
    //     // const max = data.length - 1;

    //     const num = Math.floor(Math.random() * data.length) ;
    //     //const num = Math.floor(Math.random() * max )-1;
    //     setrandomNum(num)

    // }, [data])

    const randomNum = data && data.length > 0 ? Math.floor( Math.random() * data.length) : 0 ;


    // console.log(randomNum, 'random num')


    return (
        <div >
            {!dataState ? <div className='d-flex align-itens-center justify-content-center '>
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </Spinner> </div>
                :
                <div className='bannerimg-cont' style={{ border: "0px solid black" }}>
                    <div className='bannerimage text-center d-flex flex-column align-items-center justify-content-center' style={{ backgroundImage: `url(${data[randomNum].images[0]})`, border: "0px solid black" }}>

                        <h2 style={{ fontSize: "38px", backgroundColor: "bisque" }}>{data[randomNum].title}</h2>
                        <h5 style={{ fontSize: '30px', backgroundColor: "bisque", width: "80%" }}>{data[randomNum].description}</h5>
                    </div>
                </div>
            }

        </div>
    )
}

export default Banner
