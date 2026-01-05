import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Briefcase } from "lucide-react";

const experienceData = [
  {
    title: "Full Stack Developer",
    company: "Tech Company Inc.",
    period: "Jan 2023 - Present",
    description:
      "Developing and maintaining web applications using React, Next.js, and Node.js. Collaborated with cross-functional teams to deliver high-quality software solutions.",
    achievements: [
      "Improved application performance by 40%",
      "Led migration to Next.js 14",
      "Mentored 3 junior developers",
    ],
  },
  {
    title: "Frontend Developer Intern",
    company: "Startup XYZ",
    period: "Jun 2022 - Dec 2022",
    description:
      "Worked on building responsive user interfaces and implementing new features. Gained experience in modern frontend technologies and agile development practices.",
    achievements: [
      "Built 5+ responsive landing pages",
      "Implemented reusable component library",
      "Participated in code reviews",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl sm:text-5xl font-bold mb-12 text-balance">
          Experience
        </h2>
        <div className="space-y-6">
          {experienceData.map((exp, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Briefcase className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-1">{exp.title}</CardTitle>
                    <CardDescription className="text-base">
                      {exp.company} • {exp.period}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>
                <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i}>{achievement}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
