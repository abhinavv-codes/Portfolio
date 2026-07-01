import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "TRINETRA AI",
    description: "An AI-powered traffic intelligence system that uses computer vision and machine learning for traffic monitoring, vehicle detection, helmet detection, number plate recognition, and smart analytics. Built using Python, FastAPI, React, YOLOv8, OpenCV, and SQLite.",
    image: "/projects/trinetra.svg",
    tags: ["Python", "FastAPI", "React", "YOLOv8", "OpenCV", "SQLite", "ML"],
    demoUrl: "#",
    githubUrl: "https://github.com/abhinavv-codes/TRINETRA-AI",
  },
  {
    id: 2,
    title: "Cozmic Microplastic",
    description: "An AI-based environmental monitoring platform for detecting and classifying microplastic pollution using computer vision and machine learning models. The system combines image analysis and intelligent prediction models to assist environmental research.",
    image: "/projects/microplastic.svg",
    tags: ["Python", "Machine Learning", "YOLOv8", "OpenCV", "Scikit-Learn"],
    demoUrl: "#",
    githubUrl: "https://github.com/abhinavv-codes/Cozmic-Microplastic",
  },
  {
    id: 3,
    title: "Blog Platform",
    description: "A full-stack blogging platform with user authentication, post creation, editing, commenting, and responsive design.",
    image: "/projects/blog.svg",
    tags: ["React", "Spring Boot", "PostgreSQL", "Tailwind CSS"],
    demoUrl: "#",
    githubUrl: "https://github.com/abhinavv-codes/Blog-Platform-",
  },
  {
    id: 4,
    title: "AlgoViz",
    description: "An interactive algorithm visualization platform that helps users understand sorting and searching algorithms through real-time animations and visual representations.",
    image: "/projects/algoviz.svg",
    tags: ["React", "JavaScript", "HTML", "CSS"],
    demoUrl: "#",
    githubUrl: "https://github.com/abhinavv-codes/AlgoViz",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/abhinavv-codes"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
