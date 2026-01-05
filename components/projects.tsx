"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ExternalLink, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const projectsData = [
  {
    id: 1,
    name: "GhoreyRanna – Home Food Marketplace",
    description:
      "A full-stack MERN marketplace platform that connects local home chefs with customers to order fresh, homemade meals.",
    image: "/ghoreyRanna.png", // put screenshot in public folder
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase",
      "JWT",
      "Stripe",
      "Tailwind CSS",
      "DaisyUI",
    ],
    liveUrl: "https://regal-cobbler-c7d50a.netlify.app",
    githubUrl: "https://github.com/TanvirReza1/cooking-app.git",
    details: {
      fullDescription:
        "GhoreyRanna is a full-stack MERN-based marketplace application designed to connect local home chefs with customers seeking fresh and affordable homemade meals. The platform includes role-based dashboards for users, chefs, and admins, secure authentication using Firebase and JWT, Stripe payment integration, meal management, reviews, favorites, and real-time order status tracking. This project demonstrates real-world full-stack development concepts including authentication, authorization, payments, and dashboard-based workflows.",

      challenges:
        "Implementing secure role-based access control, integrating Stripe payments securely, managing protected routes with persistent authentication, and handling complex dashboard workflows for different user roles were the main challenges. These were solved using JWT-based middleware, Firebase Authentication, and structured API design.",

      futureImprovements:
        "Planned improvements include adding a notification system for order updates, implementing real-time chat between chefs and customers, enhancing performance with caching, and improving UI animations for better user experience.",
    },
  },

  {
    id: 2,
    name: "AI Model Inventory",
    description:
      "A full-stack web application where users can explore, upload, purchase, and manage AI models with secure authentication.",
    image: "/ai-model-inventory.png", // add screenshot to public folder
    technologies: [
      "React",
      "React Router",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase Authentication",

      "Tailwind CSS",
      "DaisyUI",
    ],
    liveUrl: "https://stately-salamander-5e1fe6.netlify.app",
    githubUrl: "https://github.com/TanvirReza1/ai-inventory-client.git",
    details: {
      fullDescription:
        "AI Model Inventory is a full-stack platform designed to help developers and researchers explore, upload, purchase, and manage AI models efficiently. The application includes secure Firebase authentication, JWT-protected private routes, role-based model management, a purchase system, and responsive UI design. Users can add their own AI models, update or delete them, and view purchased models through a personalized dashboard.",

      challenges:
        "Designing secure private routes, implementing JWT-based authentication, and handling purchase-related data flow between client and server were the main challenges. These were solved by combining Firebase Authentication with backend JWT verification and structured API endpoints.",

      futureImprovements:
        "Future plans include adding user reviews for models, advanced search and filtering, analytics for model popularity, and implementing role-based dashboards for better administration.",
    },
  },

  {
    id: 3,
    name: "Apps Collection",
    description:
      "A modern React-based web application that showcases a collection of apps with an app-store-like browsing experience.",
    image: "/apps-collection.png", // add screenshot in public folder
    technologies: [
      "React 19",
      "React Router v7",
      "Vite",
      "Tailwind CSS",
      "DaisyUI",
      "Recharts",
      "LocalStorage",
    ],
    liveUrl: "https://bucolic-sopapillas-5cf914.netlify.app/",
    githubUrl: "https://github.com/TanvirReza1/apps-collection.git",
    details: {
      fullDescription:
        "Apps Collection is a responsive React application inspired by an app store experience. Users can browse applications, view detailed information, and install or uninstall apps using browser localStorage. The project focuses on clean UI, smooth user interaction, and data visualization using interactive charts to display app ratings.",

      challenges:
        "Managing installed app state using localStorage and keeping the UI synchronized across routes was challenging. This was solved by structured state handling and consistent data flow. Designing clear and responsive charts using Recharts also required careful layout planning.",

      futureImprovements:
        "Future enhancements include user authentication, backend integration for persistent data storage, search and filtering options, and adding categories for better app discovery.",
    },
  },
];

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<
    (typeof projectsData)[0] | null
  >(null);

  return (
    <>
      <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl sm:text-5xl font-bold mb-12 text-balance">
            Projects
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectsData.map((project) => (
              <Card key={project.id} className="overflow-hidden group">
                <div className="relative aspect-video overflow-hidden bg-muted">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.name}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{project.name}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 3 && (
                      <Badge variant="secondary">
                        +{project.technologies.length - 3}
                      </Badge>
                    )}
                  </div>
                  <Button
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={() => setSelectedProject(project)}
                  >
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Dialog
        open={!!selectedProject}
        onOpenChange={() => setSelectedProject(null)}
      >
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">
                  {selectedProject.name}
                </DialogTitle>
                <DialogDescription>
                  {selectedProject.description}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                <div className="relative aspect-video overflow-hidden rounded-lg bg-muted">
                  <img
                    src={selectedProject.image || "/placeholder.svg"}
                    alt={selectedProject.name}
                    className="object-cover w-full h-full"
                  />
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      Technology Stack
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      Project Description
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {selectedProject.details.fullDescription}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      Challenges Faced
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {selectedProject.details.challenges}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      Future Improvements
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {selectedProject.details.futureImprovements}
                    </p>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button asChild className="flex-1">
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live Project
                      </a>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="flex-1 bg-transparent"
                    >
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="mr-2 h-4 w-4" />
                        View Code
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
