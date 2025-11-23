import React, { useState } from 'react'
import './AddProduct.css'
import Navbar from '../Navbar/Navbar'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
const AddProduct = () => {
    const [productImage, setProductImage] = useState("")
    const [productName, setProductName] = useState("")
    const [productDescription, setProductDescription] = useState("")
    const [productMeterial, setProductMaterial] = useState("")
    // // Ist Approach
    // const createProduct = async (e) => {
    //     e.preventDefault()
    //     const response = await axios.post("https://691f330cbb52a1db22c0e370.mockapi.io/products", {
    //         productImage: productImage,
    //         productName: productName,
    //         productDescription: productDescription,
    //         productMeterial: productMeterial

    //     })
    //     console.log(response)

    // }

    // // IInd Approach
    // const createProduct = async (e) => {
    //     e.preventDefault()

    //     const formData = new FormData(e.currentTarget);
    //     // console.log(...formData)
    //     const data = Object.fromEntries(formData)
    //     // console.log(data)
    //     try {
    //         const response = await axios.post("https://691f330cbb52a1db22c0e370.mockapi.io/products", data)
    //         console.log(response)

    //     } catch (err) {
    //         console.log(err)
    //     }


    // }

    //IIIrd Approach
    const [data, setData] = useState({
        productImage: "",
        productName: "",
        productDescription: "",
        productMeterial: ""
    })

    const navigate = useNavigate()
    const createProduct = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.post("https://691f330cbb52a1db22c0e370.mockapi.io/products", data)
            if(response.status == 201) {
                navigate("/")

            } else {
                alert("Something went wrong.try again")
            }
        } catch (err) {
            console.log(err)
        }

    }

    const handleChange = (e) => {
        //    const name  = e.target.name;
        //    const value = e.target.value;
        const { name, value } = e.target;

        
        setData({ ...data, [name]: value })
        console.log(data)
    }


    return (
        <>
            <Navbar />
            {/* Ist Approach */}
            {/* <div className="form-box">
                <h2>Product Entry Form</h2>
                <form onSubmit={createProduct}>
                    <label>Product Image</label>
                    <input type="text" accept="image/*" name="productImage" onChange={(e) => setProductImage(e.target.value)} />


                    <label>Product Name</label>
                    <input type="text" placeholder="Enter product name" required name="productName" onChange={(e) => setProductName(e.target.value)} />


                    <label>Product Description</label>
                    <textarea placeholder="Enter product description" name="productDescription" onChange={(e) => setProductDescription(e.target.value)}></textarea>


                    <label>Product Material</label>
                    <input type="text" placeholder="e.g. Cotton, Leather, Metal" name="productMaterial" onChange={(e) => setProductMaterial(e.target.value)} />


                    <button type="submit">Submit</button>
                </form>
            </div> */}
            {/* 
            IInd Approach
            <div className="form-box">
                <h2>Product Entry Form</h2>
                <form onSubmit={createProduct}>
                    <label>Product Image</label>
                    <input type="text" accept="image/*" name="productImage" />


                    <label>Product Name</label>
                    <input type="text" placeholder="Enter product name" required name="productName" />


                    <label>Product Description</label>
                    <textarea placeholder="Enter product description" name="productDescription" ></textarea>


                    <label>Product Material</label>
                    <input type="text" placeholder="e.g. Cotton, Leather, Metal" name="productMaterial" />


                    <button type="submit">Submit</button>
                </form>
            </div> */}

            {/* IIIrd Approach */}

            <div className="form-box">
                <h2>Product Entry Form</h2>
                <form onSubmit={createProduct}>
                    <label>Product Image</label>
                    <input type="text" accept="image/*" name="productImage" onChange={handleChange} />


                    <label>Product Name</label>
                    <input type="text" placeholder="Enter product name" required name="productName" onChange={handleChange} />


                    <label>Product Description</label>
                    <textarea placeholder="Enter product description" name="productDescription" onChange={handleChange} ></textarea>


                    <label>Product Material</label>
                    <input type="text" placeholder="e.g. Cotton, Leather, Metal" name="productMaterial" onChange={handleChange} />


                    <button type="submit">Submit</button>
                </form>
            </div>




        </>
    )
}

export default AddProduct