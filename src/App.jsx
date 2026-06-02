import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import "./App.css";
import "./assets/css/main.css"; // Adjust the path based on where you placed the CSS file
import "leaflet/dist/leaflet.css";


import Header from "./components/Header";
import Nav from "./components/Nav";
import LandingPage from "./components/LandingPage";
import Footer from "./components/Footer";
import Accounts from "./Pages/Accounts";
import Wishlist from "./Pages/Wishlist";
import Shop from "./Pages/Shop";
import Login from "./Pages/Login";
import Cart from "./Pages/Cart";
import Register from "./Pages/Register";
import ItemList from "./components/ItemList";
import Items from "./components/Items";
import { CartProvider } from "./CartContext/CartContext";
import { CompanyProvider } from "./CompanyContext/CompanyContext";
import ProductDetails from "./Pages/ProductDetails";
import ContactUs from "./Pages/ContactUs";
import UserRegistration from "./Pages/UserRegistration";
import PaymentProcessing from "./Pages/PaymentProcessing";
import Qurbani from "./Pages/Qurbani";
import Aqeeqah from "./Pages/Aqeeqah";
import Sadaqah from "./Pages/Sadaqah";
import AboutAqeeqah from "./Pages/AboutAqeeqah";
import AboutSadaqah from "./Pages/AboutSadaqah";
import AboutQurbani from "./Pages/AboutQurbani";
import OrderSuccess from "./Pages/OrderSuccess";
import TermsAndCondition from "./Pages/TermsAndCondition";
import Testimonials from "./Pages/Testimonials";
import About from "./Pages/About";
import OrderDetails from "./Pages/OrderDetails";
import DeliveryTracking from "./Pages/DeliveryTracking";
import Invoice from "./utils/invoiceUtils";
import ShopByCategory from "./components/ShopByCategory";
import ShippingAddresses from "./components/ShippingAddresses";
import ScrollToTop from "./Pages/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";
import { HelmetProvider } from "react-helmet-async";

import { useEffect } from "react";
import {
  getCompanyDetails,
  getLocationDetails,
} from "./utils/company_location";

const Layout = () => {
  return (
    <div>
      {/* <Header /> */}
      <Nav />
      <div className="pt-20">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route
          path="/"
          element={
            <HelmetProvider>
              <ErrorBoundary>
                <CompanyProvider>
                  <CartProvider>
                    <Layout />
                  </CartProvider>
                </CompanyProvider>
              </ErrorBoundary>
            </HelmetProvider>
          }
        >

          <Route index element={<LandingPage />} />
          <Route path="/accounts" element={<Accounts />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop-by-category/:id" element={<ShopByCategory />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/itemlist/:categoryId" element={<ItemList />} />
          <Route path="/items" element={<Items />} />
          <Route path="/items/:id" element={<ProductDetails />} />
          <Route path="/contactus" element={<ContactUs />} />
          <Route path="/userregistration" element={<UserRegistration />} />
          <Route path="/payment_processing" element={<PaymentProcessing />} />
          <Route path="/order_success" element={<OrderSuccess />} />
          <Route path="/order_details/:orderId" element={<OrderDetails />} />
          <Route path="/delivery-tracking" element={<DeliveryTracking />} />
          <Route path="/invoice" element={<Invoice />} />
          <Route path="/About" element={<About />} />
          <Route path="/Qurbani" element={<Qurbani />} />
          <Route path="/Aqeeqah" element={<Aqeeqah />} />
          <Route path="/Sadaqah" element={<Sadaqah />} />
          <Route path="/AboutAqeeqah" element={<AboutAqeeqah />} />
          <Route path="/AboutQurbani" element={<AboutQurbani />} />
          <Route path="/AboutSadaqah" element={<AboutSadaqah />} />
          <Route path="/TermsAndCondition" element={<TermsAndCondition />} />
          <Route path="/Testimonials" element={<Testimonials />} />
          <Route path="/shipping-address" element={<ShippingAddresses />} />


        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
