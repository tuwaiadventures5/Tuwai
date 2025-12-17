export interface TripDetails {
  destination: string;
  travelDate: string;
  days: number;
  travelers: number;
}

export interface DailyActivity {
  day: number;
  title: string;
  description: string;
}

export interface GeneratedItinerary {
  tripTitle: string;
  overview: string;
  priceEstimateUSD: number;
  hotelRecommendation: string;
  hotelDescription: string;
  inclusions: string[];
  schedule: DailyActivity[];
}

export interface Package {
  id: string;
  title: string;
  location: string;
  image: string;
  price: number;
  days: number;
  rating: number;
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  comment: string;
  avatar: string;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
}
