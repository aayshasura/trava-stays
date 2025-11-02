import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { MapPin, Bed, Bath, Users } from "lucide-react";

const FEATURED_PROPERTIES = [
  {
    id: 1,
    slug: "beachfront-villa",
    title: "Beachfront Villa Paradise",
    location: "Goa, India",
    pricePerNight: 8500,
    bedrooms: 3,
    bathrooms: 2,
    maxGuests: 6,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=500&fit=crop",
  },
  {
    id: 2,
    slug: "mountain-retreat",
    title: "Mountain Retreat Hideaway",
    location: "Himachal Pradesh, India",
    pricePerNight: 5500,
    bedrooms: 2,
    bathrooms: 2,
    maxGuests: 4,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=500&fit=crop",
  },
  {
    id: 3,
    slug: "city-loft",
    title: "Urban City Loft",
    location: "Mumbai, India",
    pricePerNight: 6500,
    bedrooms: 2,
    bathrooms: 1,
    maxGuests: 4,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=500&fit=crop",
  },
];

export default function Home() {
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

      {/* Hero Section */}
      <section className="hero-section" style={{backgroundImage: "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&h=900&fit=crop')"}}>
        <div className="hero-overlay"></div>
        <div className="container relative z-10 h-full flex flex-col justify-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-white mb-6 leading-tight">
              Live the Space
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 font-light">
              Curated luxury properties across India's most beautiful destinations
            </p>
            <Link href="/properties">
              <div className="inline-block cursor-pointer">
                <Button className="btn-primary">EXPLORE</Button>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="section-padding bg-background">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4">Featured Properties</h2>
            <div className="w-12 h-px bg-primary"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {FEATURED_PROPERTIES.map((property) => (
              <Link key={property.id} href={`/property/${property.slug}`}>
                <div className="group cursor-pointer">
                  <Card className="overflow-hidden card-hover border-0 shadow-sm">
                    <div className="relative overflow-hidden h-64">
                      <img
                        src={property.image}
                        alt={property.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="p-6 space-y-4">
                      <div>
                        <div className="flex items-center gap-2 text-muted-foreground mb-2 text-sm">
                          <MapPin className="w-4 h-4" />
                          <span>{property.location}</span>
                        </div>
                        <h3 className="text-lg font-light group-hover:text-primary transition-colors">
                          {property.title}
                        </h3>
                      </div>

                      <div className="flex gap-6 text-sm text-muted-foreground pt-4 border-t border-border">
                        <div className="flex items-center gap-2">
                          <Bed className="w-4 h-4" />
                          <span>{property.bedrooms}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Bath className="w-4 h-4" />
                          <span>{property.bathrooms}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          <span>{property.maxGuests}</span>
                        </div>
                      </div>

                      <div className="pt-2">
                        <p className="text-lg font-light text-primary">₹{property.pricePerNight.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">per night</p>
                      </div>
                    </div>
                  </Card>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/properties">
              <div className="inline-block cursor-pointer">
                <Button className="btn-secondary">VIEW ALL PROPERTIES</Button>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section-padding bg-muted/30">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div>
                <h2 className="text-4xl md:text-5xl font-light mb-4">About Trava Stays</h2>
                <div className="w-12 h-px bg-primary"></div>
              </div>
              <p className="text-lg text-muted-foreground font-light leading-relaxed">
                We believe that every journey should be memorable. Trava Stays offers carefully curated luxury properties across India, combining comfort with authenticity.
              </p>
              <p className="text-lg text-muted-foreground font-light leading-relaxed">
                Each property is personally selected to ensure exceptional experiences for our guests. We focus on quality, service, and creating moments that last.
              </p>
              <Link href="/about">
                <div className="inline-block cursor-pointer">
                  <Button className="btn-primary">LEARN MORE</Button>
                </div>
              </Link>
            </div>

            <div className="relative h-96">
              <img
                src="https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&h=600&fit=crop"
                alt="About Trava Stays"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="section-padding bg-background">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4">Why Trava Stays</h2>
            <div className="w-12 h-px bg-primary"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Curated Selection",
                description: "Handpicked properties that meet our exacting standards for comfort and authenticity",
              },
              {
                title: "Verified Guests",
                description: "Transparent reviews and ratings from real guests who have experienced our properties",
              },
              {
                title: "Expert Support",
                description: "Dedicated support team available to ensure your stay exceeds expectations",
              },
            ].map((item, idx) => (
              <div key={idx} className="space-y-4">
                <h3 className="text-xl font-light">{item.title}</h3>
                <p className="text-muted-foreground font-light leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-light">Ready to Explore?</h2>
          <p className="text-lg font-light opacity-90 max-w-2xl mx-auto">
            Discover our collection of premium properties and book your perfect getaway
          </p>
          <Link href="/properties">
            <div className="inline-block cursor-pointer">
              <button className="px-8 py-3 bg-primary-foreground text-primary font-medium hover:bg-primary-foreground/90 transition-colors rounded-sm">
                BROWSE PROPERTIES
              </button>
            </div>
          </Link>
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
