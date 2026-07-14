import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import StudentFormPage from "./components/studentFormPage"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/student" element={<StudentFormPage />} />

        <Route path="/student/:id" element={<StudentFormPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;