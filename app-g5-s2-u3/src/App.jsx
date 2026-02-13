import { Routes, Route } from "react-router-dom"
import background from "./assets/background.jpg"
import Home from "./components/Home"
import Details from "./components/Details"

function App() {
  return (
    <div
      style={{
        backgroundImage: `url(${background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
      }}
    >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/details/:city" element={<Details />} />
      </Routes>
    </div>
  )
}

export default App
