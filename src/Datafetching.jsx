import React from 'react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router';

function Datafetching() {
    // javascript
    const [products, setProducts] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        async function fetchData() {
            try {
                const response = await fetch('https://fakestoreapi.com/products');
                const data = await response.json();
                setProducts(data);
                console.log(data);
            } catch (error) {
                setError("មានបញ្ហាក្នុងការទាញយកទិន្នន័យ សូមព្យាយាមម្តងទៀត។");
            } finally {
                setLoading(false);
            }
        }
        // call function
        fetchData();
    }, []);
    if (error) {
        return <div className='error'>Error: {error}</div>;
    } if (loading) {
        return <div style={{ textAlign: 'center' }} className='loading'><h1>Loading...</h1></div>;
    }
    return (
        <div className='allproducts'>
            <h1 className='products'>ALL PRODUCTS</h1>


            <div className='containerr'>
                {products.map(product => (
                    <div className='itemm' key={product.id}>
                        <Link to={`/product/${product.id}`}>
                        <div className='pro-image'>
                            <img src={product.image} alt={product.title} />
                        </div>

                        <div className='pro-detail'>
                            <p className='title'>{product.title}</p>
                            <p className='price'>${product.price}</p>

                        </div>
                        </Link>
                    </div>

                ))}

            </div>

        </div>
    )
}

export default Datafetching