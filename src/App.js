
import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Services from "./pages/Services/Services";
import Contact from "./pages/Contact/Contact";
import ServiceDetail from "./pages/ServiceDetails/ServiceDetail";

import NorthernSuburbs from "./pages/Areas/NorthernSuburbs";
import SouthernSuburbs from "./pages/Areas/SouthernSuburbs";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import WhatsAppButton from "./components/WhatsAppButton/WhatsAppButton";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Header />

      <main>
        <Routes>
          {/* Main pages */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />

          {/* Individual service pages */}
          <Route
            path="/services/:serviceSlug"
            element={<ServiceDetail />}
          />

          {/* Local SEO pages */}
          <Route
            path="/areas/northern-suburbs"
            element={<NorthernSuburbs />}
          />

          <Route
            path="/areas/southern-suburbs"
            element={<SouthernSuburbs />}
          />

          {/* 404 page */}
          <Route
            path="*"
            element={
              <div className="not-found-page">
                <h1>Page not found</h1>
                <p>The page you're looking for doesn't exist.</p>
                <a href="/">Return to homepage</a>
              </div>
            }
          />
        </Routes>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;
