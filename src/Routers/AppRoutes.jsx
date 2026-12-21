
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Homepage from "../Pages/Homepage";
import Productpage from "../Pages/Productpage";
import Customizepage from "../Pages/Customizepage";
import Aboutpage from "../Pages/Aboutpage";
import Contactpage from "../Pages/Contactpage";
import Cartpage from "../Pages/Cartpage";
import Favouritespage from "../Pages/Favouritespage";
import Loginpage from "../Pages/Loginpage";
import ChangePasswordpage from "../Pages/ChangePasswordpage";
import Profilepage from "../Pages/Profilepage";
import CreateAccountpage from "../Pages/CreateAccountpage";
import InfoPage from "../Pages/InfoPage";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/product" element={<Productpage />} />
      <Route path="/customize" element={<Customizepage />} />
      <Route path="/about" element={<Aboutpage />} />
      <Route path="/contact" element={<Contactpage />} />
      <Route path="/cart" element={<Cartpage />} />
      <Route path="/favourites" element={<Favouritespage />} />
      <Route path="/login" element={<Loginpage />} />
      <Route path="/change-password" element={<ChangePasswordpage />} />
      <Route path="/profile" element={<Profilepage />} />
      <Route path="/create-account" element={<CreateAccountpage />} />

      {/* Footer Information Pages */}
      <Route path="/team" element={<InfoPage pageKey="team" />} />
      <Route path="/careers" element={<InfoPage pageKey="careers" />} />
      <Route path="/press" element={<InfoPage pageKey="press" />} />
      <Route path="/sitemap" element={<InfoPage pageKey="sitemap" />} />
      <Route
        path="/investor-relations"
        element={<InfoPage pageKey="investor-relations" />}
      />
      <Route path="/magazine" element={<InfoPage pageKey="magazine" />} />
      <Route
        path="/privacy-policy"
        element={<InfoPage pageKey="privacy-policy" />}
      />
      <Route path="/terms" element={<InfoPage pageKey="terms" />} />
      <Route
        path="/return-policy"
        element={<InfoPage pageKey="return-policy" />}
      />
      <Route path="/faq" element={<InfoPage pageKey="faq" />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
