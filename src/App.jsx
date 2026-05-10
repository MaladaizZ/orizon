
import "@fontsource/roboto"
import './App.css'
import Navbar from "./components/Navbar/Navbar.jsx"
import Hero from "./components/Hero/Hero.jsx"
import Nature from "./components/Nature/Nature.jsx"
import theme from "./assets/theme.js"
import { ThemeProvider } from "@mui/material";

function App() {

  return (
    <>
    <ThemeProvider theme={theme}>
      
         <Navbar/>
         <Hero/>
         <Nature/>
    </ThemeProvider>
 
    </>
  )
}

export default App
