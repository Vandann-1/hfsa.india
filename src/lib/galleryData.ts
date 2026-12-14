export type GalleryCategory =
  | "Training & Workshops"
  | "Certificate Distribution"
  | "Leadership & Felicitation"
  | "Field & Industry Outreach";

export interface GalleryPhoto {
  id: string;
  src: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  category: GalleryCategory;
  location: string;
  aspect: "landscape" | "portrait" | "wide";
  objectPosition?: string;
  featured?: boolean;
}

export const GALLERY_CATEGORIES: {
  id: "all" | GalleryCategory;
  slug: string;
  label: string;
  description: string;
}[] = [
  {
    id: "all",
    slug: "all",
    label: "All Photos",
    description: "Complete visual archive of Haridra training, certifications, and outreach",
  },
  {
    id: "Training & Workshops",
    slug: "training",
    label: "Training & Workshops",
    description: "FoSTaC cohorts, practical quality assessments, and technical sessions",
  },
  {
    id: "Certificate Distribution",
    slug: "certificates",
    label: "Certificate Distribution",
    description: "Convocation and practitioner credential awards to qualified candidates",
  },
  {
    id: "Leadership & Felicitation",
    slug: "leadership",
    label: "Leadership & Felicitation",
    description: "Institutional leadership panels, inaugural ceremonies, and faculty welcomes",
  },
  {
    id: "Field & Industry Outreach",
    slug: "outreach",
    label: "Field & Industry Outreach",
    description: "On-site stakeholder workshops, university cohorts, and rural food safety drives",
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "haridra-training-center-stage",
    src: "/images/gallery/haridra-training-center-stage.jpg",
    width: 4000,
    height: 2252,
    title: "Haridra International Safety Training Center Inauguration",
    caption:
      "Senior leadership, academic dignitaries, and food safety faculty addressing participants beneath the official Haridra Food Safety Assurance accreditation banner.",
    category: "Leadership & Felicitation",
    location: "Haridra Training Center",
    aspect: "landscape",
    objectPosition: "object-[center_22%]",
    featured: true,
  },
  {
    id: "fostac-level2-advance-manufacturing",
    src: "/images/gallery/fostac-level2-advance-manufacturing.jpg",
    width: 1280,
    height: 960,
    title: "FoSTaC FSS Level 2 Advance Manufacturing Inaugural",
    caption:
      "Opening felicitation during the FSSAI FoSTaC Food Safety Training & Certification (FSS Level 2 Advance Manufacturing) program.",
    category: "Training & Workshops",
    location: "Academic Partner Campus",
    aspect: "landscape",
    objectPosition: "object-[center_25%]",
    featured: true,
  },
  {
    id: "practical-food-testing-assessment",
    src: "/images/gallery/practical-food-testing-assessment.jpg",
    width: 1600,
    height: 1200,
    title: "Practical Food Quality & Hazard Evaluation",
    caption:
      "Food technology trainees conducting hands-on organoleptic inspection, physical contaminant screening, and quality record scoring.",
    category: "Training & Workshops",
    location: "Food Quality Assessment Lab",
    aspect: "landscape",
    objectPosition: "object-[center_20%]",
    featured: true,
  },
  {
    id: "haridra-manual-distribution-female",
    src: "/images/gallery/haridra-manual-distribution-female.jpg",
    width: 4000,
    height: 2252,
    title: "FoSTaC Training Manual & Kit Presentation",
    caption:
      "Handing over accredited training manuals and reference dossiers to participants during the Haridra International Safety Training Center session.",
    category: "Training & Workshops",
    location: "Haridra Training Center",
    aspect: "landscape",
    objectPosition: "object-[center_25%]",
    featured: true,
  },
  {
    id: "certificate-award-student-3",
    src: "/images/gallery/certificate-award-student-3.jpg",
    width: 1200,
    height: 1600,
    title: "Candidate Certification Recognition",
    caption:
      "Awarding official training credentials to qualifying food science graduates upon completing practical evaluations.",
    category: "Certificate Distribution",
    location: "Seminar Auditorium",
    aspect: "portrait",
    objectPosition: "object-top",
  },
  {
    id: "haridra-manual-distribution-male",
    src: "/images/gallery/haridra-manual-distribution-male.jpg",
    width: 4000,
    height: 2252,
    title: "Candidate Study Dossier & Syllabus Handover",
    caption:
      "Distributing structured food safety compliance handbooks to food technology students with faculty and industry mentors.",
    category: "Training & Workshops",
    location: "Haridra Training Center",
    aspect: "landscape",
    objectPosition: "object-[center_20%]",
  },
  {
    id: "fostac-keynote-mpkv-rahuri",
    src: "/images/gallery/fostac-keynote-mpkv-rahuri.jpg",
    width: 1280,
    height: 720,
    title: "FoSTaC Keynote Address at MPKV Rahuri",
    caption:
      "Academic leadership delivering the keynote address at the College of Food Technology (Mahatma Phule Krishi Vidyapeeth, Rahuri) workshop.",
    category: "Training & Workshops",
    location: "MPKV Rahuri Campus",
    aspect: "landscape",
    objectPosition: "object-[center_22%]",
    featured: true,
  },
  {
    id: "university-cohort-group-session",
    src: "/images/gallery/university-cohort-group-session.jpg",
    width: 4096,
    height: 3072,
    title: "University Food Safety Cohort Group Photo",
    caption:
      "Faculty members, Haridra trainers, and graduating food science participants celebrating completion of the seminar workshop.",
    category: "Field & Industry Outreach",
    location: "University Seminar Hall",
    aspect: "landscape",
    objectPosition: "object-[center_35%]",
    featured: true,
  },
  {
    id: "leadership-felicitation-bouquet-2",
    src: "/images/gallery/leadership-felicitation-bouquet-2.jpg",
    width: 960,
    height: 1280,
    title: "Faculty & Guest Honor Ceremony",
    caption:
      "Welcoming senior academic coordinators and guest trainers prior to the technical food safety seminar.",
    category: "Leadership & Felicitation",
    location: "Executive Boardroom",
    aspect: "portrait",
    objectPosition: "object-top",
  },
  {
    id: "seminar-hall-training-lecture",
    src: "/images/gallery/seminar-hall-training-lecture.jpg",
    width: 1599,
    height: 899,
    title: "Interactive Food Safety & HACCP Classroom Session",
    caption:
      "Full-house technical seminar with participants completing structured compliance exercises and case evaluations.",
    category: "Training & Workshops",
    location: "Conference Hall",
    aspect: "landscape",
    objectPosition: "object-center",
  },
  {
    id: "written-assessment-workshop",
    src: "/images/gallery/written-assessment-workshop.jpg",
    width: 1280,
    height: 720,
    title: "Written Competency & Audit Assessment",
    caption:
      "Trainees completing formal evaluation sheets during the food safety practitioner certification assessment.",
    category: "Training & Workshops",
    location: "Training Hall",
    aspect: "landscape",
    objectPosition: "object-[center_25%]",
  },
  {
    id: "certificate-award-student-2",
    src: "/images/gallery/certificate-award-student-2.jpg",
    width: 1600,
    height: 1200,
    title: "Food Safety Certificate Award Ceremony",
    caption:
      "Presenting verified food safety workshop certificates to top-performing participants after CCP & hygiene modules.",
    category: "Certificate Distribution",
    location: "Seminar Auditorium",
    aspect: "landscape",
    objectPosition: "object-[center_20%]",
    featured: true,
  },
  {
    id: "certificate-award-student-1",
    src: "/images/gallery/certificate-award-student-1.jpg",
    width: 1600,
    height: 1200,
    title: "Practitioner Credential Presentation",
    caption:
      "Faculty and Haridra trainers awarding course completion certificates to food technology candidates.",
    category: "Certificate Distribution",
    location: "Seminar Auditorium",
    aspect: "landscape",
    objectPosition: "object-[center_20%]",
  },
  {
    id: "certificate-award-podium",
    src: "/images/gallery/certificate-award-podium.jpg",
    width: 1600,
    height: 1200,
    title: "Certificate Distribution at MPKV Auditorium",
    caption:
      "Recognizing student achievement at the Mahatma Phule Krishi Vidyapeeth podium following intensive HACCP & GMP training.",
    category: "Certificate Distribution",
    location: "MPKV Auditorium",
    aspect: "landscape",
    objectPosition: "object-[center_20%]",
  },
  {
    id: "leadership-felicitation-bouquet-1",
    src: "/images/gallery/leadership-felicitation-bouquet-1.jpg",
    width: 3840,
    height: 2160,
    title: "Academic & Industry Dignitary Felicitation",
    caption:
      "Formal floral welcome celebrating industry-academia collaboration between Haridra leadership and university directors.",
    category: "Leadership & Felicitation",
    location: "Executive Boardroom",
    aspect: "landscape",
    objectPosition: "object-[center_20%]",
  },
  {
    id: "industry-field-team-outreach",
    src: "/images/gallery/industry-field-team-outreach.jpg",
    width: 3264,
    height: 1472,
    title: "On-Site Agribusiness & Processing Facility Outreach",
    caption:
      "Field-level food safety awareness and stakeholder engagement with local agricultural and processing operators.",
    category: "Field & Industry Outreach",
    location: "Field Facility",
    aspect: "wide",
    objectPosition: "object-[center_35%]",
  },
  {
    id: "field-outreach-training-shed",
    src: "/images/gallery/field-outreach-training-shed.jpg",
    width: 1040,
    height: 469,
    title: "Grassroots Food Handling & Hygiene Awareness Drive",
    caption:
      "Interactive projector-led hygiene and post-harvest safety briefing with regional food handlers and enterprise teams.",
    category: "Field & Industry Outreach",
    location: "Regional Training Center",
    aspect: "wide",
    objectPosition: "object-[center_30%]",
  },
];
