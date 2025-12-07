 import { NavLink } from "react-router-dom";
 import { Sun, Moon } from "lucide-react";
 import { useState } from "react";

 export default function Navbar() {
   const [darkMode, setDarkMode] = useState(false);

   const toggleTheme = () => {
     setDarkMode(!darkMode);
     document.documentElement.classList.toggle("dark");
   };

   const navItems = [
     { name: "Home", path: "/" },
     { name: "About", path: "/about" },
     { name: "Skills", path: "/skills" },
     { name: "Projects", path: "/projects" },
     { name: "Contact", path: "/contact" },
   ];

   return (
     <nav className="sticky top-0 z-50 bg-white dark:bg-gray-900 shadow-md">
       <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
         {/* Logo */}
         <h1 className="font-bold text-xl text-black dark:text-white">
           
         </h1>

         {/* Links */}
         <div className="flex gap-6 items-center">
           {navItems.map((item) => (
             <NavLink
               key={item.name}
               to={item.path}
               className={({ isActive }) =>
                 `transition hover:text-primary ${
                   isActive
                     ? "text-primary font-semibold underline underline-offset-4"
                     : "text-black dark:text-white"
                 }`
               }
             >
               {item.name}
             </NavLink>
           ))}

           {/* Dark/Light toggle */}
           <button
             onClick={toggleTheme}
             className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition"
           >
             {darkMode ? (
               <Sun size={20} className="text-yellow-400" />
             ) : (
               <Moon size={20} className="text-blue-400" />
             )}
           </button>
         </div>
       </div>
     </nav>
   );
 }
