 import { Routes, Route } from "react-router-dom";
 import Navbar from "./components/Navbar";
 import Home from "./pages/Home";
 import About from "./pages/About";
  import Skills from "./components/Skills";
import Projects from "./components/Projects";
 import Contact from "./pages/Contact";

 function App() {
   return (
     <div className="min-h-screen bg-background text-foreground transition-colors">
       <Navbar />
       <main className="p-6">
         <Routes>
           <Route path="/" element={<Home />} />
           <Route path="/about" element={<About />} />
           <Route path="/skills" element={<Skills />} />
           <Route path="/projects" element={<Projects />} />
           <Route path="/contact" element={<Contact />} />
         </Routes>
       </main>
     </div>
   );
 }

 export default App;
