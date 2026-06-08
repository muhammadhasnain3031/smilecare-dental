export interface Testimonial {
  id: number;
  name: string;
  treatment: string;
  rating: number;
  date: string;
  quote: string;
  image: string;
  video?: boolean;
}

export const testimonials: Testimonial[] = [
  { id: 1, name: 'Hamza Rashid', treatment: 'Root Canal', rating: 5, date: '2024-05-12', quote: 'I was terrified of root canals, but the team made it completely painless. Best dental experience of my life.', image: 'https://picsum.photos/seed/patient1/100/100', video: true },
  { id: 2, name: 'Sana Mahmood', treatment: 'Invisalign', rating: 5, date: '2024-04-22', quote: 'My smile transformation with Invisalign exceeded every expectation. The staff is wonderful.', image: 'https://picsum.photos/seed/patient2/100/100' },
  { id: 3, name: 'Imran Khalid', treatment: 'Dental Implant', rating: 5, date: '2024-04-03', quote: 'My implant feels exactly like a natural tooth. Dr. Omar is a true professional.', image: 'https://picsum.photos/seed/patient3/100/100', video: true },
  { id: 4, name: 'Fatima Zaidi', treatment: 'Teeth Whitening', rating: 5, date: '2024-03-18', quote: 'Three shades brighter in one visit! I cannot stop smiling. Highly recommend SmileCare.', image: 'https://picsum.photos/seed/patient4/100/100' },
  { id: 5, name: 'Usman Tariq', treatment: 'Braces', rating: 4, date: '2024-02-28', quote: 'Great results and a friendly team throughout my two-year journey. Worth every rupee.', image: 'https://picsum.photos/seed/patient5/100/100' },
  { id: 6, name: 'Rabia Saleem', treatment: 'Veneers', rating: 5, date: '2024-02-10', quote: 'My new veneers look absolutely natural. The smile design process was amazing.', image: 'https://picsum.photos/seed/patient6/100/100', video: true },
  { id: 7, name: 'Naveed Hussain', treatment: 'All-on-4', rating: 5, date: '2024-01-25', quote: 'After years of struggling with dentures, my All-on-4 gave me my life back.', image: 'https://picsum.photos/seed/patient7/100/100' },
  { id: 8, name: 'Maryam Iqbal', treatment: 'Pediatric Care', rating: 5, date: '2024-01-08', quote: 'My kids love Dr. Hina. They actually ask to go to the dentist now!', image: 'https://picsum.photos/seed/patient8/100/100' },
];
