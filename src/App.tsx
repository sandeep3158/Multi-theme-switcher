import { useSelector } from "react-redux";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import type { RootState } from "./app/store";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Home } from "./pages/Home";
import { Sidebar } from "./components/Siderbar";
import { Header } from "./components/Header";

export const App = () => {
  const theme = useSelector((state: RootState) => state.theme.current);

  return (
    <div className={`min-h-screen transition-all duration-300 ${theme}`}>
      <Router>
        {theme === 'theme2' ? (
          <div className="flex">
            <Sidebar />
            <div className="flex-1">
              <Header hideNav  />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </div>
          </div>
        ) : (
          <>
            <Header />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </>
        )}
      </Router>
    </div>
  );

};
