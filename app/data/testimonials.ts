// Real customer reviews shown in the homepage "Customer Reviews" section.
// Add an entry here only once Amit has confirmed it is a genuine customer
// and given their name and real words — never a fabricated or AI-generated
// quote/photo. An empty list hides the whole section.

export type Testimonial = {
  name: string;
  device: string;
  quote: string;
  rating: 1 | 2 | 3 | 4 | 5;
};

export const testimonials: Testimonial[] = [];
