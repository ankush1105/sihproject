import React from "react";
import { Heart, Users, Globe, BookOpen, Camera, Map, Target, Award } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: Camera,
      title: "Virtual Tours",
      description: "Immersive 360° experiences bringing distant monasteries to your screen"
    },
    {
      icon: Map,
      title: "Interactive Maps",
      description: "Detailed navigation and route planning for your pilgrimage journey"
    },
    {
      icon: BookOpen,
      title: "Digital Archives",
      description: "Preserving manuscripts, art, and cultural artifacts for future generations"
    },
    {
      icon: Globe,
      title: "Cultural Calendar",
      description: "Never miss important festivals and spiritual celebrations"
    }
  ];

  const team = [
    {
      name: "Project Team",
      role: "Built by students passionate about cultural preservation",
      description: "A dedicated team working to bridge ancient wisdom with modern technology"
    }
  ];

  const stats = [
    { number: "25+", label: "Monasteries Documented" },
    { number: "500+", label: "Archive Items" },
    { number: "50+", label: "Cultural Events" },
    { number: "10k+", label: "Visitors Guided" }
  ];

  const values = [
    {
      icon: Heart,
      title: "Cultural Preservation",
      description: "Safeguarding Sikkim's rich Buddhist heritage for future generations through digital innovation."
    },
    {
      icon: Users,
      title: "Community Engagement",
      description: "Building bridges between monasteries, locals, and global visitors interested in Buddhist culture."
    },
    {
      icon: Target,
      title: "Responsible Tourism",
      description: "Promoting sustainable and respectful travel that benefits local communities and preserves sacred sites."
    },
    {
      icon: Award,
      title: "Educational Excellence", 
      description: "Providing accurate, comprehensive information about Buddhist philosophy, history, and practices."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-primary-glow to-accent text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About Monastery360
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed mb-8">
              A digital gateway preserving and sharing the sacred heritage of Sikkim's monasteries 
              through immersive technology and cultural storytelling.
            </p>
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 text-white">
              <Heart className="w-5 h-5" />
              <span>Built with respect for tradition and innovation</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 space-y-20">
        {/* Mission Statement */}
        <section className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">Our Mission</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Monastery360 serves as a bridge between ancient wisdom and modern accessibility, 
            creating a comprehensive digital platform that preserves, celebrates, and shares 
            the profound spiritual heritage of Sikkim's Buddhist monasteries.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Through virtual tours, detailed archives, and practical travel guidance, we aim to 
            make these sacred spaces accessible to the world while supporting sustainable tourism 
            and cultural preservation efforts in Sikkim.
          </p>
        </section>

        {/* Features */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Platform Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="monastery-card p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Stats */}
        <section className="monastery-card p-12">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Values */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="monastery-card p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <value.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-3">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Behind the Project</h2>
          <div className="max-w-2xl mx-auto">
            <div className="monastery-card p-8 text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Student Initiative</h3>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Monastery360 is built by passionate students dedicated to preserving and promoting 
                Sikkim's rich Buddhist heritage. Combining technology with cultural sensitivity, 
                our team works to create meaningful connections between ancient traditions and modern accessibility.
              </p>
              <p className="text-muted-foreground">
                We believe in the power of technology to preserve culture, educate communities, 
                and foster respectful tourism that benefits everyone.
              </p>
            </div>
          </div>
        </section>

        {/* Partnership & Support */}
        <section className="monastery-card p-8">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Partnership & Support</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Working With Monasteries</h3>
              <p className="text-muted-foreground mb-4">
                We collaborate directly with monastery communities to ensure accurate representation 
                and respectful documentation of their sacred spaces and traditions.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Monk-approved content and descriptions</li>
                <li>• Community-guided virtual tour creation</li>
                <li>• Respectful photography and documentation</li>
                <li>• Revenue sharing for sustainable development</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Support Our Mission</h3>
              <p className="text-muted-foreground mb-4">
                Help us expand our digital preservation efforts and make Sikkim's monasteries 
                accessible to the world while supporting local communities.
              </p>
              <div className="space-y-3">
                <button className="prayer-button w-full">
                  Become a Contributor
                </button>
                <button className="prayer-button golden-accent w-full">
                  Support the Project
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-6">Get Involved</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Whether you're a monastery administrator, cultural researcher, photographer, or simply 
            someone passionate about preserving heritage, we'd love to hear from you.
          </p>
          <div className="flex gap-4 justify-center">
            <button className="prayer-button">
              Contact Us
            </button>
            <button className="prayer-button golden-accent">
              Share Your Story
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}