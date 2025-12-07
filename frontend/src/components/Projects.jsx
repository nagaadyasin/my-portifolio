 import { Card } from "@/components/ui/card";

 export default function Projects() {
   const projects = [
     {
       title: "StoryMaker",
       description:
         "Personalized story generator for kids. Built with React, OpenAI API, MongoDB.",
       link: "https://books-universe-orpin.vercel.app", // 👉 link project
     },

     {
       title: "Coffee website",
       description:
         "Compact e-commerce app. Built with JavaScript, React, Tailwind CSS, Node.js.",
       link: "https://github.com/nagaadyasin/COFFEE.git", // 👉 link project
     },
     {
       title: "Ilwaad Collection",
       description:
         "Compact e-commerce app. Built with JavaScript, React, Tailwind CSS, MongoDb, Node.js.",
       link: "https://github.com/nagaadyasin/Ilwaad-Collaction.git", // 👉 link project
     },
   ];

   return (
     <div className="max-w-3xl mx-auto space-y-4">
       <h2 className="text-2xl font-bold">Projects</h2>
       <div className="grid gap-4">
         {projects.map((proj, idx) => (
           <Card
             key={idx}
             className="p-4 hover:shadow-md transition cursor-pointer"
           >
             <a
               href={proj.link}
               target="_blank"
               rel="noopener noreferrer"
               className="block space-y-1"
             >
               <h3 className="font-semibold text-lg text-pink-600 hover:underline">
                 {proj.title}
               </h3>
               <p className="text-muted-foreground">{proj.description}</p>
             </a>
           </Card>
         ))}
       </div>
     </div>
   );
 }
