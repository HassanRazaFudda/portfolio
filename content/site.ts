export const site = {
  url: "https://www.hassan-raza.live",
  name: "Hassan Raza",
  jobTitle: "Full-Stack Software Engineer",
  location: "Karachi, Pakistan",
  tagline: "Custom software and AI automation for businesses",
  email: "hassanraza4app@gmail.com",
  whatsapp: {
    display: "+92 317 2036604",
    href: "https://wa.me/923172036604",
  },
  linkedin: { display: "linkedin.com/in/hassan-engr", href: "https://www.linkedin.com/in/hassan-engr/" },
  github: { display: "github.com/HassanRazaFudda", href: "https://github.com/HassanRazaFudda" },
  upwork: {
    display: "upwork.com/freelancers/~012827350606774644",
    href: "https://www.upwork.com/freelancers/~012827350606774644",
  },
  resume: "/hassan-raza-resume.pdf",
  // Portrait shown on About and in the home "About me" section (set to null to hide it).
  photo: { src: "/about/hassan-raza.webp", width: 960, height: 1200 } as null | { src: string; width: number; height: number },
  photoAlt: "Hassan Raza, full-stack software engineer in Karachi",
} as const;

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
