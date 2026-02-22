import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, ArrowUpRight, Award, BookOpen, Users, Heart } from "lucide-react";

export default function PortfolioWebsite() {
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const moveCursor = (e) => {
      setCursor({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  const projects = [
    {
      title: "SoccerHub",
      description: "A soccer app that shows live scores, match schedules, standings, and team stats in one place.",
      link: "#",
    },
    {
      title: "Shia Prayer Time App",
      description: "A mobile/web app that provides accurate Shia prayer times, duas, and Islamic calendar features.",
      link: "#",
    },
    {
      title: "AI / Robotics Project",
      description: "AI or robotics project focused on intelligent systems and automation.",
      link: "#",
    },
  ];

  const skills = [
    "Python",
    "C++",
    "Artificial Intelligence",
    "Machine Learning",
    "Robotics & Arduino",
    "Web Development",
    "Problem Solving",
    "Algorithms",
  ];

  const academicWork = [
    "AI & Robotics Coursework",
    "Computer Science Projects",
    "STEM Research & Reports",
    "Engineering Assignments",
  ];

  const extracurriculars = [
    "Robotics / STEM Clubs",
    "Speech & Debate",
    "Tech & Coding Projects",
    "Leadership Activities",
  ];

  const volunteering = [
    "Saba Volunteering",
    "Kids Program Volunteering",
    "Al Kisa Publications",
    "Community Service & Event Support",
  ];

  const awards = [
    "Academic Achievements",
    "STEM Certificates",
    "Competition Participation",
    "Future Certifications (AI / CS)",
  ];

  return (
    <div className="min-h-screen bg-[#070b14] text-white font-sans relative overflow-x-hidden">
      {/* Glow Cursor */}
      <motion.div
        className="fixed top-0 left-0 w-40 h-40 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none z-50"
        animate={{ x: cursor.x - 80, y: cursor.y - 80 }}
        transition={{ type: "spring", stiffness: 80, damping: 20 }}
      />

      {/* Background Design */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.15),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(6,182,212,0.12),transparent_40%)] -z-10" />

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-6 max-w-7xl mx-auto backdrop-blur-xl">
        <h1 className="text-xl font-semibold tracking-wide">
          Shabbur Khan
        </h1>

        <div className="flex items-center gap-8 text-sm text-slate-300">
          <a href="#skills" className="hover:text-white transition">Skills</a>
          <a href="#projects" className="hover:text-white transition">Projects</a>
          <a href="#academics" className="hover:text-white transition">Academics</a>
          <a href="#activities" className="hover:text-white transition">Activities</a>
          <a href="#contact" className="hover:text-white transition">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-8 py-32 grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-indigo-400 mb-4 text-sm uppercase tracking-widest">
            AI • Robotics • Computer Science
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Shabbur Khan
          </h1>

          <p className="text-xl text-slate-300 mb-8 max-w-xl">
            Aspiring AI & Robotics Engineer building intelligent systems,
            innovative projects, and modern technology solutions.
          </p>

          <div className="flex flex-wrap gap-4">
            <a href="#projects">
              <Button className="px-8 py-6 text-lg bg-indigo-600 hover:bg-indigo-500 rounded-xl font-semibold shadow-lg shadow-indigo-600/20">
                View Projects
              </Button>
            </a>

            <a href="mailto:kshabbur@gmail.com">
              <Button className="px-8 py-6 text-lg bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl backdrop-blur-lg">
                Contact Me
              </Button>
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-6 mt-10 text-slate-400">
            <a href="#" className="hover:text-white transition hover:scale-110">
              <Github />
            </a>
            <a href="#" className="hover:text-white transition hover:scale-110">
              <Linkedin />
            </a>
            <a href="mailto:kshabbur@gmail.com" className="hover:text-white transition hover:scale-110">
              <Mail />
            </a>
          </div>
        </motion.div>

        {/* Focus Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 blur-2xl rounded-3xl" />
          <div className="relative bg-slate-900/60 border border-white/10 rounded-3xl p-10 backdrop-blur-xl">
            <h2 className="text-2xl font-semibold mb-6">Portfolio Overview</h2>
            <div className="space-y-4 text-slate-300 text-lg">
              <p>AI & Machine Learning Projects</p>
              <p>Robotics & Engineering Builds</p>
              <p>Academic & Research Work</p>
              <p>Leadership & Extracurricular Activities</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="max-w-7xl mx-auto px-8 py-28">
        <h2 className="text-4xl font-semibold mb-12">Skills</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <Card key={index} className="bg-slate-900/70 border border-white/10 rounded-2xl hover:border-indigo-400/40 transition">
              <CardContent className="p-6 text-center text-slate-300 font-medium">
                {skill}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="max-w-7xl mx-auto px-8 py-28">
        <h2 className="text-4xl font-semibold mb-14">Projects</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div key={index} whileHover={{ y: -6 }}>
              <Card className="bg-slate-900/70 border border-white/10 rounded-3xl hover:border-indigo-400/40 transition-all backdrop-blur-xl overflow-hidden">
                <div className="h-44 bg-gradient-to-br from-indigo-500/20 to-cyan-500/20" />
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-slate-400 text-sm mb-6">{project.description}</p>
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    <Button className="w-full bg-indigo-600 hover:bg-indigo-500 rounded-xl">
                      View Project <ArrowUpRight className="ml-2" size={18} />
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Academic Work Section */}
      <section id="academics" className="max-w-7xl mx-auto px-8 py-28">
        <h2 className="text-4xl font-semibold mb-12 flex items-center gap-3">
          <BookOpen /> Academic Work
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {academicWork.map((item, index) => (
            <Card key={index} className="bg-slate-900/70 border border-white/10 rounded-2xl">
              <CardContent className="p-6 text-slate-300">{item}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Activities + Volunteering */}
      <section id="activities" className="max-w-7xl mx-auto px-8 py-28 grid md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl font-semibold mb-10 flex items-center gap-3">
            <Users /> Extracurricular Activities
          </h2>
          <div className="space-y-6">
            {extracurriculars.map((item, index) => (
              <Card key={index} className="bg-slate-900/70 border border-white/10 rounded-2xl">
                <CardContent className="p-6 text-slate-300">{item}</CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-4xl font-semibold mb-10 flex items-center gap-3">
            <Heart /> Volunteering
          </h2>
          <div className="space-y-6">
            {volunteering.map((item, index) => (
              <Card key={index} className="bg-slate-900/70 border border-white/10 rounded-2xl">
                <CardContent className="p-6 text-slate-300">{item}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Certifications */}
      <section className="max-w-7xl mx-auto px-8 py-28">
        <h2 className="text-4xl font-semibold mb-12 flex items-center gap-3">
          <Award /> Awards & Certifications
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {awards.map((item, index) => (
            <Card key={index} className="bg-slate-900/70 border border-white/10 rounded-2xl">
              <CardContent className="p-6 text-slate-300">{item}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-4xl mx-auto px-8 py-28 text-center">
        <h2 className="text-4xl font-semibold mb-6">Let’s Connect</h2>
        <p className="text-slate-400 mb-10 text-lg">
          Open to AI, Robotics, and Computer Science opportunities.
        </p>

        <div className="flex flex-col items-center gap-6">
          <a href="mailto:kshabbur@gmail.com">
            <Button className="px-10 py-6 bg-indigo-600 hover:bg-indigo-500 text-lg rounded-xl font-semibold">
              <Mail className="mr-2" /> kshabbur@gmail.com
            </Button>
          </a>

          <a href="tel:14086625447">
            <Button className="px-10 py-6 bg-white/5 hover:bg-white/10 border border-white/10 text-lg rounded-xl">
              📞 408-662-5447
            </Button>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-10 text-slate-500 text-sm border-t border-white/10">
        © {new Date().getFullYear()} Shabbur Khan — AI • Robotics • CS Portfolio
      </footer>
    </div>
  );
}
