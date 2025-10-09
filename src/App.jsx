

import './App.css'
import {HeroUIProvider} from "@heroui/react";
import NavArea from './Components/Navbar/Navbar';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Product from './Components/Product/Product';
import AddProduct from './Components/AddProduct/AddProduct';
import CartAndPement from './Components/CartAndPement/CartAndPement';


function App() {
 

  return (
    <BrowserRouter>
      <HeroUIProvider>
        <NavArea/>
        <Routes>
          <Route path='/' element={<Product/>}/>
          <Route path='/addproduct' element={<AddProduct/>}/>
          <Route path='/CartAndPement' element={<CartAndPement/>}/>
        </Routes>
        
      </HeroUIProvider>
    </BrowserRouter>
  )
}

export default App
