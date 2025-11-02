import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function About() {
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
      <section className="section-padding bg-muted/30 border-b border-border">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-light mb-4">About Trava Stays</h1>
          <p className="text-lg text-muted-foreground font-light max-w-2xl">
            Discover our story, values, and commitment to creating unforgettable travel experiences
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="section-padding bg-background">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div>
                <h2 className="text-4xl md:text-5xl font-light mb-4">Our Story</h2>
                <div className="w-12 h-px bg-primary"></div>
              </div>
              <p className="text-lg text-muted-foreground font-light leading-relaxed">
                Trava Stays was founded with a simple belief: every journey should be memorable. We started by curating a collection of exceptional properties across India's most beautiful destinations, combining luxury with authenticity.
              </p>
              <p className="text-lg text-muted-foreground font-light leading-relaxed">
                What began as a passion project has grown into a trusted platform for travelers seeking unique, carefully selected accommodations. We believe in quality over quantity, ensuring every property meets our exacting standards.
              </p>
            </div>

            <div className="relative h-96">
              <img
                src="https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&h=600&fit=crop"
                alt="Our Story"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="section-padding bg-muted/30">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4">Our Values</h2>
            <div className="w-12 h-px bg-primary"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                title: "Quality",
                description: "Every property is carefully curated and maintained to the highest standards. We believe in quality over quantity.",
              },
              {
                title: "Authenticity",
                description: "We celebrate unique, authentic spaces that reflect the local culture and character of each destination.",
              },
              {
                title: "Service",
                description: "Your experience is our priority. We're committed to ensuring every stay exceeds expectations.",
              },
              {
                title: "Transparency",
                description: "Honest reviews, clear pricing, and straightforward communication—no hidden surprises.",
              },
            ].map((value, idx) => (
              <div key={idx} className="space-y-3">
                <h3 className="text-2xl font-light">{value.title}</h3>
                <p className="text-muted-foreground font-light leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: "50+", label: "Properties" },
              { number: "5000+", label: "Happy Guests" },
              { number: "4.8★", label: "Average Rating" },
              { number: "24/7", label: "Support" },
            ].map((stat, idx) => (
              <div key={idx} className="space-y-2">
                <p className="text-5xl font-light text-primary">{stat.number}</p>
                <p className="text-lg text-muted-foreground font-light">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-muted/30">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4">Our Team</h2>
            <div className="w-12 h-px bg-primary"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Priya Sharma",
                role: "Founder & CEO",
                bio: "Travel enthusiast with 10+ years of hospitality experience",
              },
              {
                name: "Rajesh Kumar",
                role: "Head of Properties",
                bio: "Expert in curating and managing premium accommodations",
              },
              {
                name: "Neha Patel",
                role: "Guest Relations Manager",
                bio: "Dedicated to ensuring exceptional guest experiences",
              },
            ].map((member, idx) => (
              <div key={idx} className="space-y-4 text-center">
                <div className="w-32 h-32 mx-auto bg-muted rounded-full"></div>
                <div>
                  <h3 className="text-xl font-light">{member.name}</h3>
                  <p className="text-sm text-primary font-light mb-2">{member.role}</p>
                  <p className="text-muted-foreground font-light text-sm">{member.bio}</p>
                </div>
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
            Browse our collection of premium properties and book your perfect getaway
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
