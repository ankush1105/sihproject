import React from "react";
import { Link } from "react-router-dom";
import { Camera, Map, BookOpen, Calendar, Users, Plane } from "lucide-react";
import HeroSlider from "../components/HeroSlider";

const Index = () => {
  const features = [
    {
      icon: Camera,
      title: "Virtual Tours",
      description: "Immersive 360° monastery experiences from anywhere in the world",
      href: "/monasteries",
      color: "text-blue-600"
    },
    {
      icon: Map,
      title: "Interactive Map",
      description: "Navigate sacred routes and discover hidden spiritual gems",
      href: "/map", 
      color: "text-green-600"
    },
    {
      icon: BookOpen,
      title: "Digital Archives",
      description: "Explore ancient manuscripts, murals, and cultural artifacts",
      href: "/archives",
      color: "text-purple-600"
    },
    {
      icon: Calendar,
      title: "Cultural Calendar",
      description: "Never miss sacred festivals and spiritual celebrations",
      href: "/calendar",
      color: "text-orange-600"
    },
    {
      icon: Plane,
      title: "Travel Guide",
      description: "Complete journey planning with routes and local insights",
      href: "/travel",
      color: "text-red-600"
    },
    {
      icon: Users,
      title: "Community Stories",
      description: "Share and discover personal monastery experiences",
      href: "/contributions",
      color: "text-teal-600"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <HeroSlider />

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Experience Sacred Heritage
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Discover the spiritual heart of Sikkim through immersive digital experiences, 
              connecting ancient wisdom with modern exploration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Link
                key={index}
                to={feature.href}
                className="monastery-card p-8 group text-center hover:-translate-y-4 hover:scale-110"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <feature.icon className={`w-8 h-8 ${feature.color} group-hover:scale-110 transition-transform`} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 mountain-hero">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Begin Your Spiritual Journey
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Start exploring Sikkim's monasteries today and connect with centuries of Buddhist wisdom and tradition.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/monasteries" className="prayer-button text-lg px-8 py-4">
              Explore Monasteries
            </Link>
            <Link to="/map" className="golden-accent prayer-button text-lg px-8 py-4">
              Plan Your Route
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
