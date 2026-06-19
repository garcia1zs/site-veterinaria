export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  color: 'blue' | 'mint' | 'orange' | 'yellow';
  features: string[];
}

export interface Differential {
  id: string;
  value: string;
  label: string;
  iconName: string;
  description: string;
}

export interface StructureItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  badge: string;
}

export interface Review {
  id: string;
  name: string;
  petName: string;
  petType: 'dog' | 'cat' | 'bird' | 'rabbit';
  rating: number;
  comment: string;
  avatarUrl: string;
  date: string;
}

export interface InstagramPost {
  id: string;
  imageUrl: string;
  likes: number;
  comments: number;
  caption: string;
  date: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
