
import React from "react";
import { Routes, Route } from "react-router-dom";

import Homepage from "../Pages/Homepage";
import Productpage from "../Pages/Productpage";
import Aboutpage from "../Pages/Aboutpage";
import Contactpage from "../Pages/Contactpage";
import Cartpage from "../Pages/Cartpage";
import Favouritespage from "../Pages/Favouritespage";
import Loginpage from "../Pages/Loginpage";
import Profilepage from "../Pages/Profilepage";
import CreateAccountpage from "../Pages/CreateAccountpage";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/product" element={<Productpage />} />
      <Route path="/about" element={<Aboutpage />} />
      <Route path="/contact" element={<Contactpage />} />
      <Route path="/cart" element={<Cartpage />} />
      <Route path="/favourites" element={<Favouritespage />} />
      <Route path="/login" element={<Loginpage />} />
      <Route path="/profile" element={<Profilepage />} />
      <Route path="/create-account" element={<CreateAccountpage />} />
    </Routes>
  );
}

export default AppRoutes;
