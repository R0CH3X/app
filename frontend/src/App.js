import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AskOut from "./pages/AskOut";
import Yay from "./pages/Yay";
import DatePick from "./pages/DatePick";
import FoodPick from "./pages/FoodPick";
import Letter from "./pages/Letter";
import AgencyLanding from "./pages/AgencyLanding";
import { DateProvider } from "./context/DateContext";

function App() {
  return (
    <div className="App">
      <DateProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<AgencyLanding />} />
            <Route path="/agency" element={<AgencyLanding />} />
            <Route path="/ask" element={<AskOut />} />
            <Route path="/yay" element={<Yay />} />
            <Route path="/date" element={<DatePick />} />
            <Route path="/food" element={<FoodPick />} />
            <Route path="/letter" element={<Letter />} />
          </Routes>
        </BrowserRouter>
      </DateProvider>
    </div>
  );
}

export default App;
