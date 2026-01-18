import React from 'react'
import { useState, useEffect } from 'react';
import { useParams } from 'react-router';

function ProductDetail() {
    const route = useParams();
    console.log(route);

    const [product, setProduct] = useState({})
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [count, setCount] = useState(1);

    const increment = () => {
        setCount(count + 1)
    }
    const decrement = () => {
        if (count > 1) {

            setCount(count - 1);
        }
    }
    useEffect(() => {
        // console.log('Fetching Data...')
        //create function
        const fetchData = async () => {

            try {
                const res = await fetch(`https://fakestoreapi.com/products/${route.id}`);//json string
                const data = await res.json();
                console.log(data);
                setProduct(data);
            } catch (error) {
                console.log('Error fetching data: ', error);
                //name, messsage and stack
                // setError("Something went wrong while fetching data.");
                setError(`Page កំពុងមានបញ្ហា។ សូមព្យាយាមម្តងទៀតនៅពេលក្រោយ។`);
            } finally {
                setIsLoading(false);
            }

        }

        //call function
        fetchData();

    }, []);

    if (error) {
        return <h1>{error}</h1>
    }
    if (isLoading) {
        return <h1 className='waiting'>សូមធ្វើការរង់ចាំ...</h1>
    }



    return (
        <div className='detail'>
            <div >
                {/* <h1>Product Detail</h1> */}
                <img src={product.image} alt="" />
                {/* <h2>{product.title}</h2> */}
            </div>
            <div className='productinfo'>
                <h2>{product.title}</h2>
                <h3>Price: ${product.price}</h3>
                <div className='count-and-cart'>
                <div className='count'>
                    <span onClick={decrement} className='spc'> - </span>
                    <span>{count}</span>
                    <span onClick={increment} className='spc'> + </span>

                </div>
                <button className='btn1'>Add to Cart</button>
                </div>
                <p>{product.description}</p>

            </div>

        </div>
    )
}

export default ProductDetail
