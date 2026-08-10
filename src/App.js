import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetail";

import AdminLayout from "./pages/admin/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import Products from "./pages/admin/Products";
import Settings from "./pages/admin/Settings";
import AdminLogin from "./pages/admin/adminLogin";
import Inventory from "./pages/admin/Inventory";
import OrdersList from "./pages/admin/OrdersList";
import OrderForm from "./pages/admin/OrderForm";
import OrderDetail from "./pages/admin/OrderDetails"
import SalesList from "./pages/admin/SalesList";
import SaleReceipt from "./pages/admin/SaleReceipt";
import Packing from "./pages/admin/Packing"
import CustomerDetail from "./pages/admin/Customer";
import ReturnedSales from "./pages/admin/ReturnedSales";
import StockIn from "./pages/admin/StockIn";
import InventoryHistory from "./pages/admin/InventoryHistory";
import Users from "./pages/admin/Users/Users"
import AddUser from "./pages/admin/Users/AddUsers";
import EditUser from "./pages/admin/Users/EditUser"
import Report from "./pages/admin/Report"
import CustomerSales from "./pages/admin/CustomerSales";
import CustomerSalesDetail from "./pages/admin/CustomerSalesDetail";
import ScrollToTop from "./components/ScrollToTop";

import "./App.css";

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/product/:id" element={<ProductDetails />} />

        {/* Admin routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="/admin/stock-in" element={<StockIn />} />
          <Route path="/admin/inventory-history" element={<InventoryHistory />} />
          <Route path="/admin/orders" element={<OrdersList />} />
          <Route path="/admin/orders/new" element={<OrderForm />} />
          <Route path="/admin/customer-sales" element={<CustomerSales />}/>
          <Route path="/admin/customer-sales/:customerName" element={<CustomerSalesDetail />}/>
          <Route path="/admin/orders/:id" element={<OrderDetail />} />
          <Route path="/admin/orders/edit/:id" element={<OrderForm />} />
          <Route path="/admin/sales" element={<SalesList />} />
          <Route path="/admin/packing" element={<Packing />} />
          <Route path="/admin/sales/:id" element={<SaleReceipt/>} />
          <Route path="/admin/return" element={<ReturnedSales />} />
          <Route path="/admin/customers/:id" element={<CustomerDetail />} />
          <Route path="/admin/users" element={<Users />} />
          <Route path="/admin/users/:id" element={<AddUser />} />
          <Route path="/admin/users/edit/:id" element={<EditUser />} />
          <Route path="/admin/reports" element={<Report/>} />
          <Route path="/admin/settings" element={<Settings />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
