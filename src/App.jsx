

import './App.css'
import {HeroUIProvider} from "@heroui/react";
import NavArea from './Components/Navbar/Navbar';


function App() {
 

  return (
    <>
      <HeroUIProvider>
        <NavArea/>
        
      </HeroUIProvider>
    </>
  )
}

export default App
