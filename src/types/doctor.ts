export interface EducationEntry {
  year: string;
  qualification: string;
  institution: string;
}

export interface DoctorReview {
  patient: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Doctor {
  slug: string;
  name: string;
  title: string;
  specialty: string;
  specialtySlug: string;
  qualifications: string[];
  experienceYears: number;
  languages: string[];
  bio: string;
  specializations: string[];
  education: EducationEntry[];
  achievements: string[];
  reviews: DoctorReview[];
  image: string;
  availability: string[];
}
