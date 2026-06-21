import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import stockMarketImg from "@/assets/project-images/stock-market-prediction.png";
import prisonImg from "@/assets/project-images/prison.png";
import extinguisherImg from "@/assets/project-images/extinguisher.png";

type Project = {
  title: string;
  subtitle?: string;
  highlights: string[];
  stack: string[];
  image: string;
  images?: string[];
  imageFit?: "cover" | "contain";
  links?: { label: string; href: string }[];
};

const ProjectImageCarousel = ({ project }: { project: Project }) => {
  const imageList = project.images?.length ? project.images : [project.image];
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const showPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? imageList.length - 1 : prev - 1));
  };

  const showNext = () => {
    setActiveIndex((prev) => (prev === imageList.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    setTouchStartX(event.changedTouches[0]?.clientX ?? null);
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX === null) {
      return;
    }

    const touchEndX = event.changedTouches[0]?.clientX ?? touchStartX;
    const swipeDistance = touchStartX - touchEndX;
    const threshold = 40;

    if (swipeDistance > threshold) {
      showNext();
    } else if (swipeDistance < -threshold) {
      showPrev();
    }

    setTouchStartX(null);
  };

  const currentImage = imageList[activeIndex] ?? project.image;

  return (
    <div
      className="relative aspect-video overflow-hidden border-b border-border/50 bg-white rounded-lg m-3 mb-0"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <img
        src={currentImage}
        alt={`${project.title} screenshot ${activeIndex + 1}`}
        className={
          project.imageFit === "contain"
            ? "w-full h-full object-contain object-center p-3 sm:p-4"
            : "w-full h-full object-cover"
        }
      />

      {imageList.length > 1 ? (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onClick={showPrev}
            className="absolute left-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center h-8 w-8 rounded-full bg-black/50 text-white hover:bg-black/65 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={showNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center h-8 w-8 rounded-full bg-black/50 text-white hover:bg-black/65 transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </>
      ) : null}
    </div>
  );
};

const ProjectsSection = () => {
  const projects: Project[] = [
    {
      title: "Stock Market Prediction Using Historical Data & Sentiment Analysis",
      subtitle: "An end-to-end data science project combining NLP and time-series forecasting",
      highlights: [
        "Built a Python pipeline using NLTK, TensorFlow, and Keras",
        "Performed data preprocessing and feature engineering on textual and temporal data",
        "Implemented and compared multiple ML and deep learning models",
        "Evaluated performance using standard metrics to identify optimal models",
      ],
      stack: ["Python", "TensorFlow", "Keras", "NLTK", "Machine Learning"],
      image: stockMarketImg,
      imageFit: "contain",
      links: [
        { label: "GitHub", href: "https://github.com/Vinitsharma0804/Stock-Market-Prediction" },
      ],
    },
    {
      title: "Prison Building Contract – MongoDB Data Processing",
      subtitle: "A hands-on NoSQL data processing and analytics project",
      highlights: [
        "Set up and configured MongoDB environments",
        "Designed aggregation pipelines using $match, $project, $group, $sort, and $count",
        "Transformed large datasets into structured, meaningful outputs",
        "Focused on efficient querying and performance optimization",
      ],
      stack: ["MongoDB", "Data Engineering", "NoSQL", "Aggregation Pipeline"],
      image: prisonImg,
      imageFit: "contain",
      links: [
        { label: "GitHub", href: "https://github.com/Vinitsharma0804/MongoDB" },
      ],
    },
    {
      title: "Fire-Extinguishing Autonomous Bot",
      subtitle: "A hardware-software project aimed at improving safety in emergency situations",
      highlights: [
        "Designed an autonomous robot to detect and extinguish fire",
        "Integrated sensors and actuators for reliable environment sensing",
        "Implemented simple yet robust control logic for dependable operation",
        "Tested and refined navigation and fire-extinguishing behavior for consistency",
      ],
      stack: ["Hardware/Software Integration", "Embedded Systems", "Sensors", "Actuators"],
      image: extinguisherImg,
      imageFit: "contain",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-[hsl(var(--section-bg))]">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-3">
              Projects
            </h2>
            <div className="w-16 h-px bg-[hsl(var(--primary))] mx-auto mb-5" />
            <p className="text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Turning ideas into working solutions through code and data.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-2 gap-6">
            {projects.map((project) => (
              <Card
                key={project.title}
                className="rounded-lg border border-border/70 bg-card shadow-sm overflow-hidden flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
              >
                <ProjectImageCarousel project={project} />
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg font-semibold text-foreground leading-snug">
                    {project.title}
                  </CardTitle>
                  {project.subtitle ? (
                    <p className="text-sm font-medium text-[hsl(var(--primary))] mt-1">
                      {project.subtitle}
                    </p>
                  ) : null}
                </CardHeader>
                <CardContent className="flex flex-col gap-4 flex-1 pt-0">
                  <ul className="space-y-2 text-sm text-muted-foreground flex-1">
                    {project.highlights.map((line) => (
                      <li key={line.slice(0, 48)} className="flex gap-2.5 leading-relaxed">
                        <span className="text-[hsl(var(--primary))] shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-current" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-foreground/80 mb-2">
                      Tech stack
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="font-normal text-xs rounded-md bg-[hsl(var(--skill-bg))] text-foreground border border-border/60"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  {project.links?.length ? (
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[hsl(var(--primary))] font-medium hover:underline underline-offset-2"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
