import React, { useEffect, useState } from 'react'
import './Product.css'
import Navbar from '../../components/Navbar/Navbar'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
const Product = () => {
    let { id } = useParams()
    const [product, setProduct] = useState({})
    const navigate = useNavigate()

    //delete product 
    const deleteProduct = async() => {
        const response = await axios.delete(`https://691f330cbb52a1db22c0e370.mockapi.io/products/${id}`)
        if (response.status == 200) {
            navigate("/")
        }else {
            alert("Error occurred while deleting product")
        }

    }
    //fetch single product
    const fetchProduct = async () => {
        try {
            const response = await axios.get(`https://691f330cbb52a1db22c0e370.mockapi.io/products/${id}`)

            setProduct(response.data)

        } catch (err) {
            console.log(err)
        }

    }
    useEffect(() => {
        fetchProduct()
    }, [])
    return (
        <>
            <Navbar />


            <div className="product-container">

                {/* <!-- IMAGE --> */}
                <h1>Product ID: {id}</h1>
                <div className="product-image">
                    <img src={product.productImage} alt="Product Image" />
                </div>

                {/* <!-- PRODUCT INFO --> */}
                <div className="product-info">

                    <div className="title">{product.productName}</div>
                    <div className="title">{product.productMaterial}</div>
                    <div className="description">
                        {product.productDescription}
                    </div>
                    navigate
                    {/* <!-- BUY BUTTON --> */}
                    {/* <button className="buy-btn">Buy Now</button> */}
                    {/* <!-- DELETE BUTTON --> */}
                    <button className="delete-btn" onClick={deleteProduct}>Delete</button>
                </div>
            </div>

        </>
    )
}

export default Product