import Navbar from "./components/Navbar";
import "./App.css";
import Hero from "./components/Hero";
import Card from "./components/Card";
import { Route, Routes } from "react-router-dom";
import LandingPage from "./components/../Pages/LandingPage"
function App() {
  const X = 78;
  console.log(X);

  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
      </Routes>
    </>
  );
}

export default App;
