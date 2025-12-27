import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import User from './pages/User'

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/About" element={<About/>} />
      <Route path="/User/:id" element={<User/>} />
    </Routes>
    </BrowserRouter>
  );
}

export default App;
