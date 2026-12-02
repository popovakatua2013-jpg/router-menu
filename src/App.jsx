import { Routes, Route } from "react-router-dom";
import Menu from "./components/Menu.jsx";
import HomePage from "./pages/HomePage.jsx";
import DriftPage from "./pages/DriftPage.jsx";
import TimeAttackPage from "./pages/TimeAttackPage.jsx";
import ForzaPage from "./pages/ForzaPage.jsx";

export default function App() {
  return (
    <>
      <Menu />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/drift" element={<DriftPage />} />
        <Route path="/timeattack" element={<TimeAttackPage />} />
        <Route path="/forza" element={<ForzaPage />} />
      </Routes>
    </>
  );
}
