import React from 'react'
import { Link } from 'react-router'
import '../App.css'
import { useEffect, useState } from 'react'
function Home() {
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
    return <div>Error: {error}</div>;
  } if (loading) {
    return <div style={{ textAlign: 'center' }} className='loading'><h1>Loading...</h1></div>;
  }

  return (
    <div>
      <div className='dash-board'>
        <div>
          <h3>New Collection</h3>
          <h2>Luxury Without Labels</h2>
          <p>Explore new-in product and best sellers</p>
        </div>

        <button onClick={() => window.location.href = '/product'} className='btn1'>View Collection</button>

      </div>


      <div className='featured-section'>
        <div>
          <h2 className='bsl'>Best Sellers</h2>
          <p>Explore our best seller products</p>
        </div>

     <div className="containerr">
          {products.map( item => (
            <div className="itemm" key={item.id}>
              <Link to={`/product/${item.id}`}>
            <div className="pro-image">
              <img
                src={item.image}
                alt=""
              />
            </div>
            <div className="pro-detail">
              <p className="title">{item.title}</p>
              <p className="price">${item.price}</p>
            </div>
            </Link>
          </div>
           
          ))}
        </div>

      </div>

      <button className='btn2' onClick={() => window.location.href = '/product'} >Explore more</button>

    </div>

  )
}

export default Home