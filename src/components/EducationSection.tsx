import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { GraduationCap, Calendar } from "lucide-react";

const EducationSection = () => {
  const [certDialogOpen, setCertDialogOpen] = useState(false);
  const [activeCertIndex, setActiveCertIndex] = useState<number | null>(null);

  const education = [
    {
      institution: "Technological University of the Shannon, Ireland",
      degree: "MSc in Data Analytics",
      dates: "Sep 2024 – Sep 2025",
      grade: "",
      coursework: [
        "Data Analysis & Visualization",
        "Predictive Analytics",
        "Machine Learning",
        "Big Data Technologies",
        "Statistical Modeling",
      ],
    },
    {
      institution: "Mumbai University, India",
      degree: "B.E Electronics & Telecommunication",
      dates: "Jul 2018 – Jun 2021",
      grade: "",
      coursework: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming",
        "Database Management",
        "Embedded Systems",
        "Signal Processing",
        "Computer Networks",
      ],
    }
  ];

  const certifications: Array<{
    title: string;
    issuer: string;
    date: string;
    description?: string;
    image?: string;
    pdf?: string;
  }> = [
    {
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      date: "",
      description:
        "Foundational certification validating cloud knowledge including AWS services, security, architecture, pricing, and support.",
    },
    {
      title: "Databricks Data Engineering",
      issuer: "Databricks",
      date: "",
      description:
        "Certification in data engineering concepts including ETL, data pipelines, and big data processing on the Databricks platform.",
    },
    {
      title: "GenAI Foundations in Java Dev",
      issuer: "",
      date: "",
      description:
        "Foundations of generative AI integration for Java development.",
    },
    {
      title: "GitHub Actions Automation",
      issuer: "GitHub",
      date: "",
      description:
        "Training on automating CI/CD workflows using GitHub Actions.",
    },
    {
      title: "MongoDB Aggregation Pipeline",
      issuer: "MongoDB",
      date: "",
      description:
        "Training on MongoDB aggregation framework for data transformation and analysis.",
    },
    {
      title: "Spring Boot Training",
      issuer: "",
      date: "",
      description:
        "Comprehensive training on Spring Boot framework for building production-grade applications.",
    },
  ];

  const activeCert =
    activeCertIndex !== null ? certifications[activeCertIndex] : null;

  const openCert = (index: number) => {
    setActiveCertIndex(index);
    setCertDialogOpen(true);
  };

  const handleCertDialogChange = (open: boolean) => {
    setCertDialogOpen(open);
    if (!open) {
      setActiveCertIndex(null);
    }
  };

  return (
    <section id="education" className="py-20 bg-[hsl(var(--section-bg))]">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-3">
              Education
            </h2>
            <div className="w-16 h-px bg-[hsl(var(--primary))] mx-auto mb-5" />
            <p className="text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Academic background in data analytics and engineering.
            </p>
          </div>

          {/* Education Section */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center">
              <GraduationCap className="w-5 h-5 mr-2 text-[hsl(var(--primary))]" />
              Degrees
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              {education.map((edu, index) => (
                <Card key={index} className="rounded-lg border border-border/70 bg-card shadow-sm hover:shadow-md transition-shadow duration-200 border-l-4 border-l-[hsl(var(--primary))]">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-lg font-semibold text-foreground mb-2">
                      {edu.degree}
                    </CardTitle>
                    <div className="space-y-2">
                      <p className="text-base font-medium text-[hsl(var(--primary))]">
                        {edu.institution}
                      </p>
                      <div className="flex items-center space-x-2 text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span className="font-medium">{edu.dates}</span>
                      </div>
                    </div>
                  </CardHeader>
                  {edu.coursework.length > 0 && (
                    <CardContent>
                      <p className="font-semibold text-foreground mb-3">Key Coursework:</p>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((course, courseIndex) => (
                          <Badge
                            key={courseIndex}
                            variant="secondary"
                            className="font-normal text-xs rounded-md bg-[hsl(var(--skill-bg))] text-foreground border border-border/60"
                          >
                            {course}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>
          </div>

          <div className="mt-20">
            <div className="text-center mb-14">
              <h3 className="text-3xl md:text-4xl font-semibold text-foreground mb-3">
                Certifications
              </h3>
              <div className="w-16 h-px bg-[hsl(var(--primary))] mx-auto mb-5" />
              <p className="text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Professional certificates and technical training credentials.
              </p>
            </div>

            <div className="grid md:grid-cols-1 gap-6">
              {certifications.map((cert, index) => (
                <Card
                  key={index}
                  className="rounded-lg border border-border/70 bg-card shadow-sm hover:shadow-md transition-shadow duration-200 border-l-4 border-l-[hsl(var(--primary))]"
                >
                  <CardHeader className="pb-4 space-y-3">
                    <CardTitle className="text-base font-semibold text-foreground">
                      {cert.title}
                    </CardTitle>
                    {cert.issuer ? (
                      <p className="text-sm font-medium text-[hsl(var(--primary))]">
                        {cert.issuer}
                      </p>
                    ) : null}
                    {cert.date ? (
                      <p className="text-xs text-muted-foreground">{cert.date}</p>
                    ) : null}
                    {cert.description ? (
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {cert.description}
                      </p>
                    ) : null}
                    {cert.image || cert.pdf ? (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="w-fit border-[hsl(var(--primary))] text-[hsl(var(--primary))] hover:bg-[hsl(var(--primary))] hover:text-primary-foreground"
                        onClick={() => openCert(index)}
                      >
                        View certificate
                      </Button>
                    ) : null}
                  </CardHeader>
                </Card>
              ))}
            </div>

            <Dialog open={certDialogOpen} onOpenChange={handleCertDialogChange}>
              <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                {activeCert ? (
                  <>
                    <DialogHeader>
                      <DialogTitle>{activeCert.title}</DialogTitle>
                      <DialogDescription>
                        {activeCert.issuer}
                        {activeCert.date ? ` · ${activeCert.date}` : ""}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="rounded-md border bg-muted/30 p-2">
                      {activeCert.pdf ? (
                        <iframe
                          src={activeCert.pdf}
                          title={activeCert.title}
                          className="w-full h-[min(70vh,560px)] rounded-sm"
                        />
                      ) : activeCert.image ? (
                        <img
                          src={activeCert.image}
                          alt={activeCert.title}
                          className="w-full max-h-[min(70vh,560px)] object-contain mx-auto"
                        />
                      ) : (
                        <p className="text-center text-muted-foreground py-8">
                          Certificate image not available yet.
                        </p>
                      )}
                    </div>
                  </>
                ) : null}
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
