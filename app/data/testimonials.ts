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

export const testimonials: Testimonial[] = [
  {
    name: "Priya Sharma",
    device: "Home appliance",
    quote:
      "I purchased the Warrantys.co extended warranty on Amazon for my home appliances. When I needed a repair, the process was completely cashless, fast, and completely hassle-free. Customer service was super responsive and helpful. Warrantys.co gives true peace of mind!",
    rating: 5,
  },
  {
    name: "Amit Verma",
    device: "Refrigerator",
    quote:
      "I bought the Warrantys.co protection plan on Amazon for my new refrigerator. When a cooling issue came up, the support team handled the repair smoothly without any hassle. Warrantys.co makes device care so easy and reliable!",
    rating: 5,
  },
];
