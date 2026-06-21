import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Building2, Calendar, MapPin, TrendingUp } from "lucide-react";

const ExperienceSection = () => {
  const experiences = [
    {
      company: "In-Solutions Global Ltd",
      position: "Software Engineer",
      location: "Mumbai, India",
      duration: "Sep 2022 – Aug 2024",
      logoSrc: "/ISG_Logo.jpg",
      logoAlt: "In-Solutions Global Ltd",
      achievements: [
        {
          impact: "Full-stack development & Agile delivery",
          description:
            "Developed web applications with a focus on Java and SQL using Agile methodologies, delivering reliable solutions for business requirements and increasing efficiency by 15%.",
        },
        {
          impact: "25% increase in API usage",
          description:
            "Led development of REST APIs with Spring, enhancing data flow and system integration. Got frontend exposure in Angular and TypeScript through on-the-job learning and training. Improved existing standards of APIs leading to a 25% increase in API usage.",
        },
        {
          impact: "Business analysis & client engagement",
          description:
            "Conducted business analysis in client meetings to translate requirements into actionable tasks.",
        },
        {
          impact: "DevOps & version control",
          description:
            "Implemented version control and deployment processes with Git, ensuring smooth release cycles and supporting DevOps practices.",
        },
        {
          impact: "Cross-team collaboration",
          description:
            "Integrated seamlessly into cross-functional teams like QA and project management. Gained foundational secure coding knowledge through collaboration with the Cyber Security team during quarterly inspections.",
        },
        {
          impact: "Team leadership & mentorship",
          description:
            "Supervised two employees, mentored junior staff, and supported hiring and onboarding to ensure team alignment with project goals.",
        },
      ],
      technologies: [
        "Java",
        "Spring Boot",
        "Angular",
        "TypeScript",
        "REST APIs",
        "SQL",
        "Git",
        "Agile",
      ],
    },
    {
      company: "Tata Consultancy Services (NSDL - Fintech)",
      position: "System Engineer",
      location: "Mumbai, India",
      duration: "Jun 2021 – Sep 2022",
      logoSrc: "/Tata_Consultancy_Services_Logo_2020-s640.png",
      logoLink: "https://logos-download.com/brands/tata-consultancy-services",
      logoAlt: "Tata Consultancy Services",
      achievements: [
        {
          impact: "Web application development",
          description:
            "Designed, developed, and maintained dynamic web applications using Java and SQL for backend development, HTML for frontend, and the Struts framework. Demonstrated adaptability by progressively learning and applying new skills along with OOP concepts in real-time.",
        },
        {
          impact: "Client collaboration & requirements",
          description:
            "Collaborated with clients to gather requirements and deliver tailored solutions aligned with business goals.",
        },
        {
          impact: "10% project efficiency increase",
          description:
            "Conducted comprehensive business analysis to translate user requirements into actionable development plans, increasing project efficiency by 10% by applying the Waterfall (hybrid) model for structured, sequential development and thorough documentation at each stage.",
        },
        {
          impact: "Agile delivery & tracking",
          description:
            "Ensured timely delivery via Scrum meetings, using Bugzilla for task tracking and Git for deployments.",
        },
        {
          impact: "95% issue resolution within SLA",
          description:
            "Provided high-level support to clients via an e-ticketing system, ensuring efficient resolution of technical issues. Successfully resolved 95% of problems within 5-10 minutes, significantly boosting client satisfaction.",
        },
        {
          impact: "20% defect reduction",
          description:
            "Demonstrated expertise in debugging and problem-solving, improving application performance and stability, achieving a 20% reduction in technical issues and ensuring smoother user experiences.",
        },
      ],
      technologies: [
        "Java",
        "Struts",
        "SQL",
        "HTML",
        "CSS",
        "Git",
        "Bugzilla",
      ],
    },
    {
      company: "Larsen and Toubro",
      position: "Intern (Software Engineer)",
      location: "Mumbai, India",
      duration: "May 2017 – Jun 2017",
      logoSrc: "/lnt.png",
      logoAlt: "Larsen and Toubro",
      achievements: [
        {
          impact: "Hardware-software systems",
          description:
            "Assisted in designing and building integrated hardware-software systems under senior engineer guidance.",
        },
        {
          impact: "System-level development",
          description:
            "Developed and tested system-level components to ensure correct interaction between software and hardware layers.",
        },
        {
          impact: "Debugging & validation",
          description:
            "Supported debugging, validation, and functional testing activities.",
        },
        {
          impact: "Design reviews & documentation",
          description:
            "Participated in design reviews and technical documentation to support maintainable solutions.",
        },
      ],
      technologies: [
        "Hardware Integration",
        "System Testing",
        "Debugging",
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 px-4 bg-[hsl(var(--section-bg))]">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-foreground font-space-grotesk">
            Professional{" "}
            <span className="bg-gradient-to-r from-[hsl(202_100%_42%)] to-[hsl(202_85%_28%)] bg-clip-text text-transparent">
              Journey
            </span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Java and Spring Boot delivery, fintech systems, and backend
            performance engineering.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card
              key={index}
              className="rounded-lg border border-border/70 bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <CardHeader className="pb-4">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="h-20 w-[9.5rem] sm:w-[10.5rem] shrink-0 rounded-xl bg-white border border-border px-2.5 py-2 shadow-sm flex items-center justify-start">
                      {exp.logoLink ? (
                        <a href={exp.logoLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-start h-full w-full">
                          <img
                            src={exp.logoSrc}
                            alt={exp.logoAlt}
                            className="h-14 sm:h-16 w-auto max-w-none object-contain object-left"
                          />
                        </a>
                      ) : (
                        <img
                          src={exp.logoSrc}
                          alt={exp.logoAlt}
                          className="h-14 sm:h-16 w-auto max-w-none object-contain object-left"
                        />
                      )}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-foreground font-space-grotesk">
                        {exp.position}
                      </h3>
                      <div className="flex items-center gap-2 text-[hsl(var(--primary))] font-semibold text-lg mt-1">
                        <Building2 className="w-4 h-4 shrink-0" />
                        {exp.company}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col lg:items-end gap-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 shrink-0" />
                      {exp.duration}
                    </div>
                    {exp.location ? (
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 shrink-0" />
                        {exp.location}
                      </div>
                    ) : null}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="relative">
                  <div className="hidden md:block space-y-4">
                    {exp.achievements.map((achievement, achIndex) => (
                      <div
                        key={achIndex}
                        className="flex gap-4 p-4 bg-muted/40 rounded-lg border border-primary/10"
                      >
                        <div className="flex-shrink-0 mt-1">
                          <div className="w-8 h-8 bg-primary/15 rounded-full flex items-center justify-center">
                            <TrendingUp className="w-4 h-4 text-[hsl(var(--primary))]" />
                          </div>
                        </div>
                        <div className="space-y-2 min-w-0">
                          <div className="text-[hsl(var(--primary))] font-semibold text-lg leading-snug">
                            {achievement.impact}
                          </div>
                          <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                            {achievement.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="md:hidden">
                    <Carousel
                      opts={{ align: "start", loop: true }}
                      className="w-full relative"
                    >
                      <CarouselContent className="-ml-2">
                        {exp.achievements.map((achievement, achIndex) => (
                          <CarouselItem key={achIndex} className="pl-2 basis-full">
                            <div className="flex gap-4 p-4 bg-muted/40 rounded-lg border border-primary/10">
                              <div className="flex-shrink-0 mt-1">
                                <div className="w-8 h-8 bg-primary/15 rounded-full flex items-center justify-center">
                                  <TrendingUp className="w-4 h-4 text-[hsl(var(--primary))]" />
                                </div>
                              </div>
                              <div className="space-y-2 min-w-0">
                                <div className="text-[hsl(var(--primary))] font-semibold text-lg leading-snug">
                                  {achievement.impact}
                                </div>
                                <p className="text-muted-foreground leading-relaxed text-sm">
                                  {achievement.description}
                                </p>
                              </div>
                            </div>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                      <CarouselPrevious className="left-2 border-border bg-background shadow-sm" />
                      <CarouselNext className="right-2 border-border bg-background shadow-sm" />
                    </Carousel>

                    <div className="flex justify-center gap-2 mt-4">
                      {exp.achievements.map((_, achIndex) => (
                        <div
                          key={achIndex}
                          className="w-2 h-2 rounded-full bg-muted-foreground/30"
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <h4 className="text-sm font-semibold text-muted-foreground mb-3">
                    Technologies used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="text-xs font-normal rounded-md bg-[hsl(var(--skill-bg))] text-foreground border border-border/60"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
