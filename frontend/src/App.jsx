
import React, { useEffect, lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Link,
} from "react-router-dom";

// =====================================================
// NAVBAR
// =====================================================

import Navbar from "./Components/Navbar/Navbar";

// =====================================================
// HOME COMPONENTS
// Keep these eager because they form the homepage.
// =====================================================

import Homeslider from "./Components/Home/Homeslider";
import WhyChooseBar from "./Components/Home/WhyChooseBar";
import Range from "./Components/Range/Range";
import Project from "./Components/Project/Project";
import WhyChooseSteelKraft from "./Components/Home/WhyChooseSteelKraft";
import PanIndiaService from "./Components/Home/PanIndiaService";
import WhoWeServe from "./Components/Home/WhoWeServe";
import NatureApplications from "./Components/Home/NatureApplications";
import ReadyToBuild from "./Components/Home/ReadyToBuild";
import Aboutus from "./Components/Home/Aboutus";
import FasterByDesign from "./Components/Home/FasterByDesign";
import Gallery from "./Components/Home/Gallery";
import FaqSection from "./Components/Home/FaqSection";

// =====================================================
// LAZY LOAD OTHER PAGES
// These are downloaded when their routes are visited.
// =====================================================

const Contact = lazy(() => import("./Components/Contact/Contact"));
const ProjectPage = lazy(() => import("./Components/ProjectPage/ProjectPage"));
const Homecottages = lazy(() => import("./Components/HomeCottages/HomeCottages"));
const OneBHK = lazy(() => import("./Components/Work/OneBHK"));
const Twobhk = lazy(() => import("./Components/Work/Twobhk"));
const Threebhk = lazy(() => import("./Components/Work/Threebhk"));
const FourBhk = lazy(() => import("./Components/Work/FourBhk"));
const AboutPage = lazy(() => import("./Components/About/About"));

// =====================================================
// ADMIN DASHBOARD
// Load only when /admin is opened.
// =====================================================

const AdminDashboard = lazy(() => import("./Admin/AdminDashboard"));

// =====================================================
// COMMON COMPONENTS
// =====================================================

import Footer from "./Components/Footer/Footer";
import Popup from "./Components/Popup/Popup";
import GetQuote from "./Components/Popup/GetQuote";
import FloatingChat from "./Components/Popup/FloatingChat";
import SeoMetadata from "./Components/Seomain/SeoMetadata";

// =====================================================
// PAGE LOADING FALLBACK
// =====================================================

function PageLoader() {
  return (
    <div
      style={{
        minHeight: "50vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Arial, sans-serif",
        color: "#555",
      }}
      role="status"
      aria-live="polite"
    >
      Loading...
    </div>
  );
}

// =====================================================
// SCROLL TO TOP ON ROUTE CHANGE
// =====================================================

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  }, [pathname]);

  return null;
}

// =====================================================
// HOME PAGE
// =====================================================

function Home() {
  return (
    <>
      <Homeslider />
      <Aboutus />
      <WhyChooseBar />
      <Range />
      <WhoWeServe />
      <FasterByDesign />
      <Project />
      <Gallery />
      <FaqSection />
      <PanIndiaService />
      <WhyChooseSteelKraft />
      <NatureApplications />
      <ReadyToBuild />
    </>
  );
}

// =====================================================
// 404 PAGE
// =====================================================

function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        padding: "20px",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>404</h1>

      <p>Page Not Found</p>

      <Link
        to="/"
        style={{
          textDecoration: "none",
          padding: "12px 24px",
          background: "#c17c4d",
          color: "#ffffff",
          borderRadius: "6px",
        }}
      >
        Back to Home
      </Link>
    </div>
  );
}

// =====================================================
// APP LAYOUT
// =====================================================

function AppLayout() {
  const location = useLocation();
  const pathname = location.pathname;

  const websiteRoutes = [
    "/",
    "/about",
    "/contact",
    "/projects",
    "/homes-cottages",
    "/work/1bhk",
    "/work/2bhk",
    "/work/3bhk",
    "/work/4bhk",
  ];

  const isWebsitePage = websiteRoutes.includes(pathname);

  const showQuotePopup = isWebsitePage;
  const showConsultationPopup = pathname === "/";
  const showFloatingChat = pathname === "/";

  return (
    <>
      {/* SEO */}
      {isWebsitePage && <SeoMetadata />}

      {/* NAVBAR */}
      {isWebsitePage && <Navbar />}

      {/* HOME POPUP */}
      {showConsultationPopup && <Popup />}

      {/* GET A QUOTE */}
      {showQuotePopup && <GetQuote />}

      {/* FLOATING CHAT */}
      {showFloatingChat && <FloatingChat />}

      {/* ROUTES */}
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<AboutPage />} />

          <Route path="/contact" element={<Contact />} />

          <Route path="/projects" element={<ProjectPage />} />

          <Route path="/homes-cottages" element={<Homecottages />} />

          <Route path="/work/1bhk" element={<OneBHK />} />

          <Route path="/work/2bhk" element={<Twobhk />} />

          <Route path="/work/3bhk" element={<Threebhk />} />

          <Route path="/work/4bhk" element={<FourBhk />} />

          {/* ADMIN */}
          <Route path="/admin/*" element={<AdminDashboard />} />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>

      {/* FOOTER */}
      {isWebsitePage && <Footer />}
    </>
  );
}

// =====================================================
// MAIN APP
// =====================================================

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
