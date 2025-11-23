import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './Home.css'
import Navbar from '../Navbar/Navbar'
import { Link } from 'react-router-dom'
const Home = () => {
    const styles = {
    button: {
    marginTop: "10px",
    display: "inline-block",
    padding: "8px 14px",
    background: "#007bff",
    color: "white",
    borderRadius: "6px",
    textDecoration: "none",
    marginLeft:"20px",
  }
}

    const [products, setProducts] = useState([])
    const fetchProducts = async () => {
        try {
            const response = await axios.get("https://691f330cbb52a1db22c0e370.mockapi.io/products")
            
          setProducts(response.data)
            // console.log(response.data)
           

        } catch (err) {
            console.log(err)
        }


    }

    useEffect(() => {
        fetchProducts()

    }, [])
    return (
        <>
        <Navbar />
         <h1>Product List</h1>

            <div className="product-list">
                {products.map((product, index) => (
                    <div className="product-card" key={index}>
                        <img src={product.productImage} className="product-image" />
                       
                        <div className="product-name">{product.productName}</div>
                        <div className="product-description">{product.productDescription}</div>


                       
                         <Link to={`/products/${product.id}`} style={styles.button}>
            See More
          </Link>
                    </div>))}
            </div>
        </>
    )
}

export default Home