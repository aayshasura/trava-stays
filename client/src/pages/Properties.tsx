import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { MapPin, Bed, Bath, Users, Search, Filter } from "lucide-react";
import { useState } from "react";

const ALL_PROPERTIES = [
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
  {
    id: 4,
    slug: "lake-house",
    title: "Serene Lake House",
    location: "Kerala, India",
    pricePerNight: 7200,
    bedrooms: 3,
    bathrooms: 2,
    maxGuests: 6,
    image: "https://images.unsplash.com/photo-1570129477492-45a003537e1f?w=600&h=500&fit=crop",
  },
  {
    id: 5,
    slug: "desert-palace",
    title: "Desert Palace Retreat",
    location: "Rajasthan, India",
    pricePerNight: 6800,
    bedrooms: 4,
    bathrooms: 3,
    maxGuests: 8,
    image: "https://images.unsplash.com/photo-1571896349842-b08d4ca1205b?w=600&h=500&fit=crop",
  },
  {
    id: 6,
    slug: "forest-cottage",
    title: "Enchanted Forest Cottage",
    location: "Uttarakhand, India",
    pricePerNight: 4800,
    bedrooms: 2,
    bathrooms: 1,
    maxGuests: 4,
    image: "https://images.unsplash.com/photo-1520763185298-1b434c919eba?w=600&h=500&fit=crop",
  },
];

export default function Properties() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("all");

  const locations = ["all", ...Array.from(new Set(ALL_PROPERTIES.map(p => p.location)))];

  const filteredProperties = ALL_PROPERTIES.filter((property) => {
    const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = selectedLocation === "all" || property.location === selectedLocation;
    return matchesSearch && matchesLocation;
  }).sort((a, b) => a.title.localeCompare(b.title));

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

      {/* Header Section */}
      <section className="section-padding bg-muted/30 border-b border-border">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-light mb-4">Our Properties</h1>
          <p className="text-lg text-muted-foreground font-light max-w-2xl">
            Explore our curated collection of luxury properties across India's most beautiful destinations
          </p>
        </div>
      </section>

      {/* Search & Filter Section */}
      <section className="section-padding bg-background border-b border-border">
        <div className="container">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search properties..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary text-sm"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="flex-1 px-4 py-3 bg-background border border-border focus:outline-none focus:ring-1 focus:ring-primary text-sm"
              >
                {locations.map(location => (
                  <option key={location} value={location}>
                    {location === "all" ? "All Locations" : location}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="text-sm text-muted-foreground mt-4">
            {filteredProperties.length} of {ALL_PROPERTIES.length} properties
          </p>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="section-padding flex-1">
        <div className="container">
            {filteredProperties.length > 0 ? (
              <div className="grid md:grid-cols-3 gap-8">
                {filteredProperties.map((property) => (
                <Link key={property.id} href={`/property/${property.slug}`}>
                  <div className="group cursor-pointer">
                    <Card className="overflow-hidden card-hover border-0 shadow-sm h-full flex flex-col">
                      <div className="relative overflow-hidden h-64">
                        <img
                          src={property.image}
                          alt={property.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      <div className="p-6 space-y-4 flex flex-col flex-1">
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

                        <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
                          <div>
                            <p className="text-lg font-light text-primary">₹{property.pricePerNight.toLocaleString()}</p>
                            <p className="text-xs text-muted-foreground">per night</p>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground mb-4">No properties found</p>
              <Button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedLocation("all");
                }}
                className="btn-secondary"
              >
                CLEAR FILTERS
              </Button>
            </div>
          )}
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
