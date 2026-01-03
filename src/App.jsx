import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Tasks from "./pages/Tasks"
import Posts from "./pages/Posts"
import Navbar from "./components/layout/Navbar"
import { ToastContainer } from 'react-toastify'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/tasks" />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/posts" element={<Posts />} />
      </Routes>

      {/* Toast Container */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        // theme="colored"
      />
    </BrowserRouter>
  )
}

export default App