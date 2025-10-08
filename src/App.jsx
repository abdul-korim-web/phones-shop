

import './App.css'
import {HeroUIProvider} from "@heroui/react";
import NavArea from './Components/Navbar/Navbar';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Product from './Components/Product/Product';
import AddProduct from './Components/AddProduct/AddProduct';


function App() {
 

  return (
    <BrowserRouter>
      <HeroUIProvider>
        <NavArea/>
        <Routes>
          <Route path='/' element={<Product/>}/>
          <Route path='/addproduct' element={<AddProduct/>}/>
        </Routes>
        
      </HeroUIProvider>
    </BrowserRouter>
  )
}

export default App
