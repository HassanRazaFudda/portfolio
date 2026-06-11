import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CaseStudies from "@/components/CaseStudies";
import TechStack from "@/components/TechStack";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.hassan-raza.live/#website",
      url: "https://www.hassan-raza.live/",
      name: "Hassan Raza Portfolio",
      description:
        "Portfolio of Hassan Raza, a senior Node.js developer and software architect specializing in backend systems, APIs, databases, and AI integrations.",
      inLanguage: "en",
      publisher: {
        "@id": "https://www.hassan-raza.live/#person",
      },
    },
    {
      "@type": "ProfilePage",
      "@id": "https://www.hassan-raza.live/#profile",
      url: "https://www.hassan-raza.live/",
      name: "Hassan Raza - Senior Node.js Developer",
      isPartOf: {
        "@id": "https://www.hassan-raza.live/#website",
      },
      about: {
        "@id": "https://www.hassan-raza.live/#person",
      },
    },
    {
      "@type": "Person",
      "@id": "https://www.hassan-raza.live/#person",
      name: "Hassan Raza",
      url: "https://www.hassan-raza.live/",
      jobTitle: "Senior Node.js Developer and Software Architect",
      worksFor: {
        "@type": "Organization",
        name: "TapTap Technologies",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Sindh Madressatul Islam University",
      },
      knowsAbout: [
        "Node.js",
        "NestJS",
        "TypeScript",
        "REST API development",
        "Backend architecture",
        "MongoDB",
        "PostgreSQL",
        "AWS",
        "AI workflow integration",
        "Database optimization",
      ],
      sameAs: [
        "https://www.linkedin.com/in/hassan-engr/",
        "https://github.com/HassanRazaFudda",
        "https://www.upwork.com/freelancers/~012827350606774644",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://www.hassan-raza.live/#services",
      name: "Backend Development and Software Architecture Services",
      url: "https://www.hassan-raza.live/#contact",
      provider: {
        "@id": "https://www.hassan-raza.live/#person",
      },
      areaServed: "Worldwide",
      serviceType: [
        "Node.js backend development",
        "NestJS application development",
        "REST API architecture",
        "MongoDB and PostgreSQL optimization",
        "AI API integration",
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navbar />
      <main>
        <Hero />
        <CaseStudies />
        <Experience />
        <TechStack />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
