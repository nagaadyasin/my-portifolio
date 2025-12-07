 import { Badge } from "@/components/ui/badge";

 export default function Skills() {
   const skills = [
     "JavaScript",
     "HTML",
     "CSS",
     "React",
     "Node.js",
     "Express",
     "MongoDB",
     "Tailwind CSS",
     "Git",
     "Adobe Photoshop",
     "Adobe Illustrator",
     "Adobe InDesign",
     "VS Code",
   ];

   return (
     <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
       <h2 className="text-2xl font-bold">Skills</h2>
       <p className="text-muted-foreground">
         These are the technologies and tools I use to build joyful, inclusive
         web apps and designs.
       </p>
       <div className="flex flex-wrap gap-3">
         {skills.map((skill) => (
           <Badge
             key={skill}
             className="text-sm px-3 py-1 rounded-md shadow hover:scale-105 transition"
           >
             {skill}
           </Badge>
         ))}
       </div>
     </div>
   );
 }
