import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Download, BadgeCheck } from "lucide-react";

export default function Home() {
  const navigate = useNavigate();

  return (
    <section className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8 items-center">
      {/* Left: Image */}
      <div className="flex justify-center">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTygu8LPS6RmUYhaplFrCOJWxCDJ3a14dCsag&s"
          alt="Nagaad"
          className="w-72 h-72 object-cover rounded-xl shadow-lg"
        />
      </div>

      {/* Right: Text */}
      <div className="space-y-4">
        <h1 className="text-4xl font-bold">Hello 👋 I'm Nagaad</h1>
        <p className="text-muted-foreground text-lg">
          Full-Stack Developer & UI Designer. I build joyful, inclusive apps for
          children and families and coffee website.
        </p>

        <ul className="space-y-1 text-sm">
          <li>
            <strong>Name:</strong> Nagaad Yasin
          </li>
          <li>
            <strong>Age:</strong> 25 years Old
          </li>
          <li>
            <strong>phone:</strong> +252 63 3805558
          </li>
          <li>
            <strong>Location:</strong> Hargeisa, Somaliland
          </li>
          <li>
            <strong>Email:</strong> amiiraqurux656@gmail.com
          </li>
        </ul>

        {/* Buttons */}
        <div className="flex gap-4 mt-4">
          <a
            href="/cv.pdf"
            download
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
          >
            <Download size={18} /> Download CV
          </a>

          <Button
            variant="outline"
            onClick={() => navigate("/skills")}
            className="flex items-center gap-2"
          >
            <BadgeCheck size={18} /> View Skills
          </Button>
        </div>
      </div>
    </section>
  );
}
