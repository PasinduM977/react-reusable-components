import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import { Container } from "@mui/material";
import TablePage from "./pages/TablePage";
import CartPage from "./pages/CartPage";

function App() {
  return (
    <>
      <Navbar />
      <Container sx={{ mt: 4 }}>
        <Routes>
          <Route path="*" element={<Navigate to={"/tablePage"} />} />
          <Route path="/tablePage" element={<TablePage />} />
          <Route path="/cartPage" element={<CartPage />} />
        </Routes>
      </Container>
    </>
  );
}

export default App;
