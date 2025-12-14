"use client"

import { Routes, Route, Navigate } from "react-router-dom"
import { useAuth } from "./contexts/AuthContext"
import Layout from "./components/Layout"

// Public Pages
import Landing from "./pages/Landing"

// Customer Pages
import CustomerDashboard from "./pages/customer/CustomerDashboard"
import Marketplace from "./pages/customer/Marketplace"
import DishDetail from "./pages/customer/DishDetail"
import Cart from "./pages/customer/Cart"
import OrderTracking from "./pages/customer/OrderTracking"
import CustomerOrders from "./pages/customer/CustomerOrders"
import CustomerProfile from "./pages/customer/CustomerProfile"

// HomeMaker Pages
import HomeMakerDashboard from "./pages/homemaker/HomeMakerDashboard"
import MyMenu from "./pages/homemaker/MyMenu"
import OrdersManagement from "./pages/homemaker/OrdersManagement"
import KitchenSchedule from "./pages/homemaker/KitchenSchedule"
import HomeMakerReviews from "./pages/homemaker/HomeMakerReviews"
import Earnings from "./pages/homemaker/Earnings"
import HomeMakerProfile from "./pages/homemaker/HomeMakerProfile"

// Driver Pages
import DriverDashboard from "./pages/driver/DriverDashboard"
import DeliveriesList from "./pages/driver/DeliveriesList"
import DeliveryDetail from "./pages/driver/DeliveryDetail"
import DriverEarnings from "./pages/driver/DriverEarnings"
import DriverProfile from "./pages/driver/DriverProfile"

function App() {
  const { user } = useAuth()

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Landing />} />

        {/* Customer Routes */}
        <Route
          path="/customer/dashboard"
          element={user?.role === "customer" ? <CustomerDashboard /> : <Navigate to="/" />}
        />
        <Route
          path="/customer/marketplace"
          element={user?.role === "customer" ? <Marketplace /> : <Navigate to="/" />}
        />
        <Route
          path="/customer/dish/:id"
          element={user?.role === "customer" ? <DishDetail /> : <Navigate to="/" />}
        />
        <Route
          path="/customer/cart"
          element={user?.role === "customer" ? <Cart /> : <Navigate to="/" />}
        />
        <Route
          path="/customer/orders"
          element={user?.role === "customer" ? <CustomerOrders /> : <Navigate to="/" />}
        />
        <Route
          path="/customer/order/:id"
          element={user?.role === "customer" ? <OrderTracking /> : <Navigate to="/" />}
        />
        <Route
          path="/customer/profile"
          element={user?.role === "customer" ? <CustomerProfile /> : <Navigate to="/" />}
        />

        {/* HomeMaker Routes */}
        <Route
          path="/homemaker/dashboard"
          element={user?.role === "homemaker" ? <HomeMakerDashboard /> : <Navigate to="/" />}
        />
        <Route
          path="/homemaker/menu"
          element={user?.role === "homemaker" ? <MyMenu /> : <Navigate to="/" />}
        />
        <Route
          path="/homemaker/orders"
          element={user?.role === "homemaker" ? <OrdersManagement /> : <Navigate to="/" />}
        />
        <Route
          path="/homemaker/schedule"
          element={user?.role === "homemaker" ? <KitchenSchedule /> : <Navigate to="/" />}
        />
        <Route
          path="/homemaker/reviews"
          element={user?.role === "homemaker" ? <HomeMakerReviews /> : <Navigate to="/" />}
        />
        <Route
          path="/homemaker/earnings"
          element={user?.role === "homemaker" ? <Earnings /> : <Navigate to="/" />}
        />
        <Route
          path="/homemaker/profile"
          element={user?.role === "homemaker" ? <HomeMakerProfile /> : <Navigate to="/" />}
        />

        {/* Driver Routes */}
        <Route
          path="/driver/dashboard"
          element={user?.role === "driver" ? <DriverDashboard /> : <Navigate to="/" />}
        />
        <Route
          path="/driver/deliveries"
          element={user?.role === "driver" ? <DeliveriesList /> : <Navigate to="/" />}
        />
        <Route
          path="/driver/delivery/:id"
          element={user?.role === "driver" ? <DeliveryDetail /> : <Navigate to="/" />}
        />
        <Route
          path="/driver/earnings"
          element={user?.role === "driver" ? <DriverEarnings /> : <Navigate to="/" />}
        />
        <Route
          path="/driver/profile"
          element={user?.role === "driver" ? <DriverProfile /> : <Navigate to="/" />}
        />
      </Routes>
    </Layout>
  )
}

export default App
