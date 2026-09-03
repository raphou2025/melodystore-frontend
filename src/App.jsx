import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;

// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { Toaster } from 'react-hot-toast';
// import { CartProvider } from './context/CartContext';
// import { ThemeProvider } from './context/ThemeContext';
// import Navbar from './components/common/Navbar';
// import Footer from './components/common/Footer';
// import Home from './pages/Home';
// import Products from './pages/Products';
// import ProductDetail from './pages/ProductDetail';
// import Cart from './pages/Cart';
// import About from './pages/About';
// import Contact from './pages/Contact';

// function App() {
//   return (
//     <ThemeProvider>
//       <CartProvider>
//         <Router>
//           <div className="min-h-screen flex flex-col bg-light dark:bg-dark-bg transition-colors duration-300">
//             <Navbar />
//             <main className="flex-grow">
//               <Routes>
//                 <Route path="/" element={<Home />} />
//                 <Route path="/products" element={<Products />} />
//                 <Route path="/product/:id" element={<ProductDetail />} />
//                 <Route path="/cart" element={<Cart />} />
//                 <Route path="/about" element={<About />} />
//                 <Route path="/contact" element={<Contact />} />
//               </Routes>
//             </main>
//             <Footer />
//             <Toaster 
//               position="bottom-right"
//               toastOptions={{
//                 duration: 3000,
//                 style: {
//                   background: '#363636',
//                   color: '#fff',
//                 },
//                 success: {
//                   style: {
//                     background: '#22c55e',
//                   },
//                 },
//                 error: {
//                   style: {
//                     background: '#ef4444',
//                   },
//                 },
//               }}
//             />
//           </div>
//         </Router>
//       </CartProvider>
//     </ThemeProvider>
//   );
// }

// export default App;
