import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import DailyDashboard from "./pages/DailyDashboard";
import AddHabitForm from "./pages/AddHabitForm";
import ConsistencyGrid from "./pages/ConsistencyGrid";
import Insights from "./pages/Insights";
import AboutPage from "./pages/AboutPage";
import NotFound from "./pages/NotFound";
import { useHabits } from "./data/useHabits";

function App() {
  const habitData = useHabits();

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home habitData={habitData} />} />
        <Route path="/dashboard" element={<DailyDashboard habitData={habitData} />} />
        <Route path="/add-habit" element={<AddHabitForm habitData={habitData} />} />
        <Route path="/insights" element={<Insights habitData={habitData} />} />
        <Route path="/consistency" element={<ConsistencyGrid habitData={habitData} />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;