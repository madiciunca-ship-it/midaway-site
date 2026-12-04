// src/App.jsx
import React from "react";
import {
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AdminOrders from "./pages/AdminOrders";
import Authors from "./pages/Authors.jsx";
import AuthorDetail from "./pages/AuthorDetail.jsx";
import Servicii from "./pages/Servicii";
import PoliticaAnulare from "./pages/PoliticaAnulare";

import Home from "./pages/Home";
import Books from "./pages/Books";
import BookDetail from "./pages/BookDetail"; // păstrat pt. alte importuri interne
import BookDetailWithPurchase from "./pages/BookDetailWithPurchase";
import BundleDetail from "./pages/BundleDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Volunteers from "./pages/Volunteers";
import Travelers from "./pages/Travelers";
import TravelerDetail from "./pages/TravelerDetail";
import Guides from "./pages/Guides.jsx";
import GuideDetail from "./pages/GuideDetail.jsx";
import Multimedia from "./pages/Multimedia";
import Donate from "./pages/Donate";
import Sponsorizari from "./pages/Sponsorizari";
import ThanksNewsletter from "./pages/ThanksNewsletter";
import Events from "./pages/Events.jsx";
import EventCheckout from "./pages/EventCheckout.jsx";
import EventConfirmation from "./pages/EventConfirmation.jsx";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Cookies from "./pages/Cookies";
import PoliticaDescarcare from "./pages/PoliticaDescarcare";

// ✅ doar ClearCartOnThanks, FĂRĂ CartProvider aici
import { ClearCartOnThanks } from "./context/CartContext";
import Checkout from "./pages/Checkout";
import ThanksOrder from "./pages/ThanksOrder.jsx";

// flags + wrapper route
import { SITE_FLAGS } from "./config";
import ProtectedFlagRoute from "./components/ProtectedFlagRoute";

export default function App() {
  const location = useLocation();

  const isStandaloneEventPage =
  location.pathname.startsWith("/event/") ||
  location.pathname === "/targ";
  return (
    <>
      {/* golește coșul automat când ajungem pe /thanks */}
      <ClearCartOnThanks />

      {!isStandaloneEventPage && <Header />}

      <main className={isStandaloneEventPage ? undefined : "container"}>
        <Routes>
          {/* Acasă */}
          <Route path="/" element={<Home />} />

          {/* Cărți */}
          <Route path="/carti" element={<Books />} />
          <Route path="/carti/pachete/:id" element={<BundleDetail />} />
          <Route path="/carti/:id" element={<BookDetailWithPurchase />} />
          <Route path="/carti/o-zi-de-care-sa-ti-amintesti-ebook" element={<BookDetailWithPurchase />} />
          <Route path="/admin/orders" element={<AdminOrders />} />

          {/* Blog */}
<Route path="/blog" element={<Blog />} />
<Route path="/blog/:id" element={<BlogDetail />} />

{/* Link scurt pentru newsletter — folosit în social media */}
<Route
  path="/newsletter"
  element={<Navigate to="/blog#newsletter" replace />}
/>

          {/* Proiecte */}
          <Route path="/proiecte" element={<Projects />} />
          <Route path="/proiecte/:id" element={<ProjectDetail />} />
          <Route path="/evenimente" element={<Events />} />
          <Route path="/servicii" element={<Servicii />} />
          <Route path="/politica-anulare" element={<PoliticaAnulare />} />
         
          {/* Pagini controlate prin flags */}
          <Route
            path="/donatii"
            element={
              <ProtectedFlagRoute
                flag={SITE_FLAGS.showDonations}
                element={<Donate />}
              />
            }
          />
          <Route
            path="/sponsorizari"
            element={
              <ProtectedFlagRoute
                flag={SITE_FLAGS.showSponsorships}
                element={<Sponsorizari />}
              />
            }
          />
          <Route
            path="/voluntari"
            element={
              <ProtectedFlagRoute
                flag={SITE_FLAGS.showVolunteers}
                element={<Volunteers />}
              />
            }
          />

          {/* Alte secțiuni */}
          <Route path="/calatori" element={<Travelers />} />
          <Route path="/calatori/:id" element={<TravelerDetail />} />
          <Route path="/ghizi" element={<Guides />} />
          <Route path="/ghizi/:id" element={<GuideDetail />} />
          <Route path="/multimedia" element={<Multimedia />} />
          <Route path="/multumim-newsletter" element={<ThanksNewsletter />} />
          <Route path="/autori" element={<Authors />} />
          <Route path="/autori/:slug" element={<AuthorDetail />} />

          {/* Checkout */}
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/thanks" element={<ThanksOrder />} />

          {/* Legale */}
          <Route path="/termeni" element={<Terms />} />
          {/* alias vechi, păstrat */}
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/cookies" element={<Cookies />} />
          {/* rutele noi pe română pentru link-urile din footer/checkout */}
          <Route path="/politica-confidentialitate" element={<Privacy />} />
          <Route path="/politica-cookies" element={<Cookies />} />
          <Route path="/politica-descarcare" element={<PoliticaDescarcare />} />

          {/* alias suplimentar deja existent */}
          <Route path="/multumesc-newsletter" element={<ThanksNewsletter />} />

          {/* Static */}
          <Route path="/despre" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Checkout special pentru târguri și evenimente */}
          <Route
  path="/targ"
  element={<Navigate to="/event/targ" replace />}
/>
          
          <Route
  path="/event/confirmare"
  element={<EventConfirmation />}
/>
<Route
  path="/event/:slug"
  element={<EventCheckout />}
/>
          {/* 404 */}
          <Route path="*" element={<div style={{ padding: 24 }}>Pagina nu există.</div>} />
        </Routes>
      </main>

      {!isStandaloneEventPage && <Footer />}
    </>
  );
}
