
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './components/Home/Home'
import AddProduct from './components/AddProduct/AddProduct'
import Task from './components/Task/Task'
import CreateTask from './components/Task/CreateTask'
import Product from './components/Product/Product'
function App() {


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/addProduct" element={<AddProduct />} />
          <Route path="/tasks" element={<Task />} />
          <Route path="/products/:id" element={<Product />} />
          <Route path="/addTask" element={<CreateTask />} />
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
