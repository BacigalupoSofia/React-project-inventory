import { useState, useEffect } from "react";
import Header from "./components/Header.jsx";
import Home from "./components/Home.jsx";
import Providers from "./components/Providers.jsx";
import MyOrders from "./components/MyOrders.jsx";
import ProductView from "./pages/ProductView.jsx";
import Session from "./components/Session.jsx";
import NotFound from "./components/NotFound.jsx";
import Login from "./components/Login.jsx";
import Registration from "./components/Registration.jsx";
import { Routes, Route } from "react-router-dom";
import SeeDetails from "./components/SeeDetails.jsx";
import Footer from "./components/Footer.jsx";
import { api } from "./api.js";
import { Navigate } from "react-router-dom";

function App() {
  const [user, setUser] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true); //user is logged in? checking when waiting useEffect

  const [products, setProducts] = useState([]);
  const [stockProducts, setStockProducts] = useState([]);
  const [error, setError] = useState(null);

  const [loading, setLoading] = useState(true);

  //state and useeffect to pass props of currentcard and set to update my cart
  // i use this in product grid to add to cart
  // and in myorders to display that saved cart
  const [addedToCart, setAddedToCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("addedToCart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.log("Error loading saved cart:", error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("addedToCart", JSON.stringify(addedToCart));
  }, [addedToCart]);

  useEffect(() => {
    api
      .listProducts()
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    api
      .listStockProducts("user_id")
      .then((data) => {
        setStockProducts(Object.values(data));
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    api
      .getProfile()
      .then((data) => {
        setUser(data);
      })
      .catch(() => {
        setUser(null);
      })
      .finally(() => {
        setCheckingSession(false);
      });
  }, []);

  if (checkingSession) {
    return <p>Checking login...</p>;
  }

  if (!user) {
    return (
      <>
        <Header />
        <Routes>
          <Route path="/login" element={<Login onLogin={setUser} />} />
          <Route path="/registration" element={<Registration />} />
          <Route path="*" element={<Login onLogin={setUser} />} />
        </Routes>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Navigate to="/" replace />} />
        <Route path="/registration" element={<Navigate to="/" replace />} />

        <Route
          path="/stock"
          element={
            loading ? (
              <p>Loading products...</p>
            ) : (
              <ProductView
                products={products}
                stockProducts={stockProducts}
                error={error}
                addedToCart={addedToCart}
                setAddedToCart={setAddedToCart}
              />
            )
          }
        />
        <Route
          path="/stock/:id"
          element={
            <SeeDetails products={products} stockProducts={stockProducts} />
          }
        />

        <Route path="/providers" element={<Providers />} />
        <Route
          path="/orders"
          element={
            <MyOrders
              addedToCart={addedToCart}
              products={products}
              stockProducts={stockProducts}
            />
          }
        />
        <Route
          path="/session"
          element={<Session onLogout={() => setUser(null)} />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
