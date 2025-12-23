import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Header from './components/Header';
import Footer from './components/Footer';
import Services from "./pages/Services";


import Home from './pages/Home';
import ContactUs from './pages/ContactUs';
import AboutUs from './pages/AboutUs';
import Blogs from './pages/Blogs';
import BlogDetails from "./pages/blogs/BlogDetails";



import LowVoltage from './pages/low-voltage/lowVoltage';



export default function App() {
return (
<div className="app-root">
<Navbar />
<Header />


<main className="main-content">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/contact" element={<ContactUs />} />
<Route path="/about" element={<AboutUs />} />

<Route path="/services" element={<Services />} />


<Route path="/low-voltage/*" element={<LowVoltage />} />

<Route path="/blogs" element={<Blogs />} />
<Route path="/blogs/:slug" element={<BlogDetails />} />


{/* fallback to home */}
<Route path="*" element={<Navigate to="/" replace />} />
</Routes>
</main>


<Footer />
</div>
);
}