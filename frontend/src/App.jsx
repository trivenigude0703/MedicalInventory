import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage.jsx";
import Registration from "./pages/Registration.jsx";

function App() {
  const hasAccount = false;

  return (
    <Routes>
      <Route
        path="/"
        element={
          hasAccount ?
            <Navigate to="/Login" /> : <Navigate to="/Register" />
        }
      />
      <Route path="/Login" element={<LoginPage />} />
      <Route path="/Registration" element={<Registration />} />
    </Routes>
  );
}

export default App;


