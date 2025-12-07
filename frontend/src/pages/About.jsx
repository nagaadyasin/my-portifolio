 import { Facebook, Instagram, PhoneCall } from "lucide-react";
 import { Button } from "@/components/ui/button";

 export default function About() {
   return (
     <section className="max-w-4xl mx-auto px-4 py-12 space-y-8">
       {/* Intro */}
       <div className="space-y-2">
         <h1 className="text-4xl font-bold">Hello, I’m Nagaad Yasin</h1>
         <h2 className="text-xl font-semibold text-primary">
           UI & Web Developer
         </h2>
       </div>

       {/* Description */}
       <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
         <p>
           I'm a passionate full-stack developer and creative designer based in
           Hargeisa, Somaliland. I specialize in building joyful, safe, and
           inclusive digital experiences for children and families.
         </p>
         <p>
           My work blends clean code with playful UI/UX design that sparks
           imagination and emotional connection. Whether it's a story generator,
           a mini-market, or a contact hub, I craft every detail with care and
           creativity.
         </p>
         <p>
           I thrive on React, Express, MongoDB, and Tailwind CSS — but what
           truly drives me is the joy of seeing kids smile when they use my
           apps. I believe technology should be warm, welcoming, and personal.
           That’s why I design with empathy, code with clarity, and build with
           purpose.
         </p>
       </div>

       {/* Get in Touch Button (WhatsApp link) */}
       <div>
         <a
           href="https://wa.me/252633805558"
           target="_blank"
           rel="noopener noreferrer"
         >
           <Button className="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-6 py-2 rounded-lg transition flex items-center gap-2">
             <PhoneCall size={20} /> Get in Touch
           </Button>
         </a>
       </div>

       {/* Social Icons */}
       <div className="flex gap-6 items-center">
         <a
           href="https://facebook.com"
           target="_blank"
           rel="noopener noreferrer"
           className="hover:text-blue-600 transition"
         >
           <Facebook size={28} />
         </a>
         <a
           href="https://instagram.com"
           target="_blank"
           rel="noopener noreferrer"
           className="hover:text-pink-500 transition"
         >
           <Instagram size={28} />
         </a>
         <a
           href="https://PhoneCall.com"
           target="_blank"
           rel="noopener noreferrer"
           className="hover:text-pink-500 transition"
         >
           <PhoneCall size={28} />
         </a>
       </div>
     </section>
   );
 }
