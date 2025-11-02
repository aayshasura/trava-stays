import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link, useParams } from "wouter";
import { MapPin, Bed, Bath, Users, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const PROPERTIES_DATA: Record<string, any> = {
  "beachfront-villa": {
    id: 1,
    title: "Beachfront Villa Paradise",
    location: "Goa, India",
    pricePerNight: 8500,
    bedrooms: 3,
    bathrooms: 2,
    maxGuests: 6,
    description: "Experience luxury by the sea in this stunning beachfront villa. Wake up to ocean views, enjoy private beach access, and relax in world-class amenities.",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1571896349842-b08d4ca1205b?w=1200&h=800&fit=crop",
    ],
    amenities: ["Private Beach", "Pool", "WiFi", "Kitchen", "AC", "Parking", "Gym", "Spa"],
    reviews: [
      { author: "Rajesh K.", rating: 5, comment: "Absolutely stunning property! The views are breathtaking and the service is impeccable." },
      { author: "Priya M.", rating: 5, comment: "Best vacation ever. The villa exceeded all expectations. Highly recommended!" },
      { author: "Amit S.", rating: 4, comment: "Great location and beautiful property. Would definitely book again." },
    ]
  },
  "mountain-retreat": {
    id: 2,
    title: "Mountain Retreat Hideaway",
    location: "Himachal Pradesh, India",
    pricePerNight: 5500,
    bedrooms: 2,
    bathrooms: 2,
    maxGuests: 4,
    description: "Escape to the mountains and experience tranquility in this cozy mountain retreat. Perfect for nature lovers and those seeking peace.",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1520763185298-1b434c919eba?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1570129477492-45a003537e1f?w=1200&h=800&fit=crop",
    ],
    amenities: ["Mountain View", "Fireplace", "WiFi", "Kitchen", "Heating", "Parking", "Garden", "Terrace"],
    reviews: [
      { author: "Vikram P.", rating: 5, comment: "Perfect getaway from the city. The mountain views are incredible." },
      { author: "Neha T.", rating: 5, comment: "Loved every moment. The property is well-maintained and peaceful." },
      { author: "Arjun D.", rating: 5, comment: "Highly recommend for a relaxing vacation." },
    ]
  },
  "city-loft": {
    id: 3,
    title: "Urban City Loft",
    location: "Mumbai, India",
    pricePerNight: 6500,
    bedrooms: 2,
    bathrooms: 1,
    maxGuests: 4,
    description: "Stay in the heart of the city with this modern urban loft. Perfect for business travelers and city explorers.",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&h=800&fit=crop",
    ],
    amenities: ["City View", "Modern Kitchen", "WiFi", "AC", "Parking", "Gym", "Laundry", "Workspace"],
    reviews: [
      { author: "Sanjay R.", rating: 4, comment: "Great location and modern amenities. Perfect for business trips." },
      { author: "Divya N.", rating: 5, comment: "Loved the loft! Very stylish and comfortable." },
      { author: "Rohan K.", rating: 4, comment: "Good value for money in a prime location." },
    ]
  },
};

export default function PropertyDetail() {
  const params = useParams();
  const slug = params.slug as string;
  const property = PROPERTIES_DATA[slug];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!property) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <nav className="sticky top-0 z-50 bg-background border-b border-border">
          <div className="container flex items-center justify-between py-6">
            <Link href="/">
              <div className="flex items-center gap-3 cursor-pointer">
                <img src="/logo.svg" alt="Trava Stays" className="h-12 w-auto" />
              </div>
            </Link>
          </div>
        </nav>
        <div className="container py-12">
          <p className="text-lg text-muted-foreground">Property not found</p>
          <Link href="/properties">
            <div className="inline-block cursor-pointer mt-4">
              <Button className="btn-primary">Back to Properties</Button>
            </div>
          </Link>
        </div>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="container flex items-center justify-between py-6">
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer">
              <img src="/logo.svg" alt="Trava Stays" className="h-12 w-auto" />
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-12">
            <Link href="/">
              <div className="text-foreground hover:text-primary transition-colors text-sm font-medium cursor-pointer">HOME</div>
            </Link>
            <Link href="/properties">
              <div className="text-foreground hover:text-primary transition-colors text-sm font-medium cursor-pointer">PROPERTIES</div>
            </Link>
            <Link href="/about">
              <div className="text-foreground hover:text-primary transition-colors text-sm font-medium cursor-pointer">ABOUT</div>
            </Link>
            <a href="https://www.airbnb.com" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors text-sm font-medium">BOOK</a>
          </div>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div className="container py-4">
        <Link href="/properties">
          <div className="text-primary hover:text-primary/80 transition-colors text-sm cursor-pointer">← Back to Properties</div>
        </Link>
      </div>

      {/* Main Content */}
      <section className="section-padding flex-1">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Images & Details */}
            <div className="lg:col-span-2 space-y-8">
              {/* Image Gallery */}
              <div className="space-y-4">
                <div className="relative bg-muted h-96 overflow-hidden">
                  <img
                    src={property.images[currentImageIndex]}
                    alt={property.title}
                    className="w-full h-full object-cover"
                  />
                  {property.images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background p-2 rounded-full transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background p-2 rounded-full transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>
                {property.images.length > 1 && (
                  <div className="flex gap-2">
                    {property.images.map((_: any, idx: number) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`w-16 h-16 rounded-sm overflow-hidden transition-opacity ${
                          idx === currentImageIndex ? "opacity-100 ring-2 ring-primary" : "opacity-50 hover:opacity-75"
                        }`}
                      >
                        <img src={property.images[idx]} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Property Info */}
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <MapPin className="w-4 h-4" />
                    <span>{property.location}</span>
                  </div>
                  <h1 className="text-4xl md:text-5xl font-light mb-4">{property.title}</h1>
                  <p className="text-lg text-muted-foreground font-light leading-relaxed">{property.description}</p>
                </div>

                {/* Amenities */}
                <div>
                  <h2 className="text-2xl font-light mb-4">Amenities</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {property.amenities.map((amenity: string, idx: number) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Property Details */}
                <div className="grid grid-cols-3 gap-4 py-6 border-y border-border">
                  <div className="flex items-center gap-3">
                    <Bed className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Bedrooms</p>
                      <p className="text-lg font-light">{property.bedrooms}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Bath className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Bathrooms</p>
                      <p className="text-lg font-light">{property.bathrooms}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Max Guests</p>
                      <p className="text-lg font-light">{property.maxGuests}</p>
                    </div>
                  </div>
                </div>

                {/* Reviews */}
                <div>
                  <h2 className="text-2xl font-light mb-6">Guest Reviews</h2>
                  <div className="space-y-4">
                    {property.reviews.map((review: any, idx: number) => (
                      <div key={idx} className="border border-border p-4 rounded-sm space-y-2">
                        <div className="flex items-start justify-between">
                          <p className="font-light text-sm">{review.author}</p>
                          <div className="flex gap-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <div
                                key={i}
                                className={`w-4 h-4 ${i < review.rating ? "bg-primary" : "bg-muted"}`}
                              ></div>
                            ))}
                          </div>
                        </div>
                        <p className="text-muted-foreground font-light">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Booking Card */}
            <div className="lg:col-span-1">
              <Card className="p-8 sticky top-24 border-0 shadow-sm space-y-6">
                <div>
                  <p className="text-muted-foreground text-sm mb-2 font-light">Price per night</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-light text-primary">₹{property.pricePerNight.toLocaleString()}</span>
                  </div>
                </div>

                <div className="space-y-3 border-t border-b border-border py-6">
                  <div className="flex justify-between text-sm font-light">
                    <span className="text-muted-foreground">Subtotal (3 nights)</span>
                    <span>₹{(property.pricePerNight * 3).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm font-light">
                    <span className="text-muted-foreground">Service fee</span>
                    <span>₹{Math.round(property.pricePerNight * 3 * 0.1).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-light text-lg">
                    <span>Total</span>
                    <span className="text-primary">₹{Math.round(property.pricePerNight * 3 * 1.1).toLocaleString()}</span>
                  </div>
                </div>

                <a href="https://www.airbnb.com" target="_blank" rel="noopener noreferrer">
                  <Button className="w-full btn-primary">BOOK NOW</Button>
                </a>

                <div className="space-y-2 text-sm text-muted-foreground font-light">
                  <p>✓ Free cancellation up to 7 days</p>
                  <p>✓ Instant confirmation</p>
                  <p>✓ 24/7 support</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <img src="/logo.svg" alt="Trava Stays" className="h-8 w-auto mb-4 invert" />
              <p className="text-sm opacity-70">Live the Space</p>
            </div>
            <div>
              <h4 className="font-medium mb-4 text-sm">NAVIGATION</h4>
              <ul className="space-y-2 text-sm opacity-70">
                <li><Link href="/"><div className="hover:opacity-100 transition-opacity cursor-pointer">Home</div></Link></li>
                <li><Link href="/properties"><div className="hover:opacity-100 transition-opacity cursor-pointer">Properties</div></Link></li>
                <li><Link href="/about"><div className="hover:opacity-100 transition-opacity cursor-pointer">About</div></Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4 text-sm">CONTACT</h4>
              <ul className="space-y-2 text-sm opacity-70">
                <li>Email: info@travastays.com</li>
                <li>Phone: +91 XXXX XXXX</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4 text-sm">FOLLOW</h4>
              <div className="flex gap-4 text-sm opacity-70">
                <a href="#" className="hover:opacity-100 transition-opacity">Instagram</a>
                <a href="#" className="hover:opacity-100 transition-opacity">Facebook</a>
              </div>
            </div>
          </div>
          <div className="border-t border-background/20 pt-8 text-center text-sm opacity-70">
            <p>&copy; 2025 Trava Stays. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
