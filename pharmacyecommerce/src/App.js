import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

// User Components
import UserNavbar from "./components/usercomponents/UserNavbar";
import Footer from "./components/usercomponents/Footer";

// User Pages
import Landing from "./pages/userpages/Landing";
import Login from "./pages/userpages/Login";
import Register from "./pages/userpages/Register";
import ProductCategory from "./pages/userpages/ProductPerCategory";
import ProductPage from "./pages/userpages/ProductPage";
import CartPage from "./pages/userpages/CartPage";
import CheckoutPage from "./pages/userpages/CheckoutPage";
import UserOrderHistory from "./pages/userpages/UserOrderHistory";

// Admin Components
import AdminSidebar from "./components/admincomponents/AdminSidebar";

// Admin Pages
import AdminLogin from "./pages/adminpages/AdLogin";
import AdminDashboard from "./pages/adminpages/AdminDashboard";
import AdminProducts from "./pages/adminpages/AdminProducts";
import AdminViewUsers from "./pages/adminpages/AdminViewUsers";
import AdminPrescription from "./pages/adminpages/AdminPrescription";
import AdminOrders from "./pages/adminpages/AdminOrders";

function App() {
  const isAdminLoggedIn = sessionStorage.getItem("loggedInAdmin");

  return (
    <Router>
      <Routes>
        <Route
          path="/*"
          element={
            <>
              <UserNavbar />
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/Register" element={<Register />} />
                <Route path="/Login" element={<Login />} />
                <Route path="/ProductCategory" element={<ProductCategory />} />
                <Route path="/ProductPage" element={<ProductPage />} />
                <Route path="/CartPage" element={<CartPage />} />
                <Route path="/CheckoutPage" element={<CheckoutPage />} />
                <Route path="/OrderHistory" element={<UserOrderHistory />} />
                {/* Admin Login uses User layout */}
                <Route
                  path="/AdminLogin"
                  element={
                    isAdminLoggedIn ? (
                      <Navigate to="/admin/dashboard" />
                    ) : (
                      <AdminLogin />
                    )
                  }
                />
              </Routes>
              <Footer />
            </>
          }
        />

        {/* ADMIN ROUTES - Fixed Structure */}
        <Route
          path="/admin/*"
          element={
            isAdminLoggedIn ? (
              <Routes>
                <Route 
                  path="dashboard" 
                  element={
                    <AdminSidebar>
                      <AdminDashboard />
                    </AdminSidebar>
                  } 
                />
                <Route 
                  path="products" 
                  element={
                    <AdminSidebar>
                      <AdminProducts />
                    </AdminSidebar>
                  } 
                />
                <Route 
                  path="users" 
                  element={
                    <AdminSidebar>
                      <AdminViewUsers />
                    </AdminSidebar>
                  } 
                />
                <Route 
                  path="prescription" 
                  element={
                    <AdminSidebar>
                      <AdminPrescription />
                    </AdminSidebar>
                  } 
                />
                <Route 
                  path="orders" 
                  element={
                    <AdminSidebar>
                      <AdminOrders />
                    </AdminSidebar>
                  } 
                />
              </Routes>
            ) : (
              <Navigate to="/AdminLogin" />
            )
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
