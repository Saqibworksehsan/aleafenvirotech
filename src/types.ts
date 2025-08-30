export interface Feature {
  icon: string;
  title: string;
  desc: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Application {
  industry: string;
  image: string;
}

export interface Testimonial {
  text: string;
  author: string;
}

export interface FooterLink {
  label: string;
  url: string;
}

export interface ContactFormData {
  name: string;
  company: string;
  email: string;
  effluent: string;
  message: string;
}