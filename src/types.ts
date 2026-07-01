export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Doctor {
  id: string;
  name: string;
  role: string;
  qualifications: string;
  bio: string;
  image: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  initial: string;
}

export interface Appointment {
  id: string;
  fullName: string;
  phoneNumber: string;
  preferredDate: string;
  service: string;
  status: 'pending' | 'confirmed';
  createdAt: string;
}
