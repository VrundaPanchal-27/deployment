// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Navbar from "./Component/Navbar";
// import Footer from "./Component/Footer";

// import Home from "./Pages/Home";
// import About from "./Pages/About";
// import Contact from "./Pages/Contact";
// import AdminLogin from "./Pages/Admin/AdminLogin";

// function App() {
//   const isAdmin = localStorage.getItem("isAdmin") || false
//   return (
//     <BrowserRouter>
//       <div className="flex min-h-screen flex-col bg-slate-950">
//         <Navbar />

//         <main className="flex-1">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/contact" element={<Contact />} />
//             <Route path="/contact" element={<AdminLogin />} />
//           </Routes>
//         </main>

//         <Footer />
//       </div>
//     </BrowserRouter>
//   );
// }

// export default App;


import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Component/Navbar";
import Footer from "./Component/Footer";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import AdminLogin from "./Pages/Admin/AdminLogin";
import AdminDashboard from "./Pages/Admin/AdminDashbord";

function App() {
  const isAdminPage =
    window.location.pathname === "/admin-login" ||
    window.location.pathname === "/admin-dashboard";

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        {!isAdminPage && <Navbar />}

        <main className="grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route path="/admin-dashbord" element={<AdminDashboard />} />
          </Routes>
        </main>

        {!isAdminPage && <Footer />}
      </div>
    </BrowserRouter>
  );
}

export default App;