export interface Education {
  title: string;
  place: string;
  period: string;
}

export interface Certification {
  title: string;
  issuer: string;
  period: string;
}

export const EDUCATION: Education[] = [
  {
    title: "Master of Computer Applications (MCA)",
    place: "Sri Jayachamarajendra College of Engineering (SJCE), Mysore, India",
    period: "2014 - 2017",
  },
];

// TODO: owner to confirm both certifications (carried over from the old portfolio site)
export const CERTIFICATIONS: Certification[] = [
  { title: "AWS Certified Solutions Architect - Professional", issuer: "Amazon Web Services", period: "2026" },
  { title: "Red Hat Certified Engineer", issuer: "Red Hat", period: "Issued Jan 2010" },
];
