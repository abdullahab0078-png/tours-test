
export interface Destination {
  id: string;
  name: string;
  country: string;
  price: number;
  rating: number;
  image: string;
  description: string;
  tags: string[];
  duration: string;
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  avatar: string;
}

export interface ItineraryItem {
  day: number;
  title: string;
  description: string;
}
