import React from "react";
import { Car, Train, Plane, MapPin, Clock, Info, Phone, AlertTriangle } from "lucide-react";

export default function Travel() {
  const transportOptions = [
    {
      icon: Plane,
      title: "By Air",
      route: "Bagdogra Airport (IXB) → Gangtok",
      duration: "3.5 hours total",
      details: [
        "Nearest airport: Bagdogra (West Bengal)",
        "Distance to Gangtok: 124 km (3 hours by road)",
        "Helicopter service available to Gangtok helipad",
        "Pre-paid taxi counters available at airport"
      ],
      cost: "₹150-200 per km for taxi",
      tips: "Book helicopter in advance during peak season"
    },
    {
      icon: Train,
      title: "By Rail",
      route: "New Jalpaiguri (NJP) → Gangtok",
      duration: "3 hours by road from NJP",
      details: [
        "Nearest railway station: New Jalpaiguri (NJP)",
        "Well connected to major Indian cities",
        "Shared taxis (Sumo) available from NJP",
        "Reserved taxi services also available"
      ],
      cost: "₹200-300 per seat in shared taxi",
      tips: "Shared taxis more economical for solo travelers"
    },
    {
      icon: Car,
      title: "By Road",
      route: "Various routes via Siliguri",
      duration: "Varies by starting point",
      details: [
        "NH10 is the main highway to Gangtok",
        "Good road conditions year-round",
        "Self-drive options available",
        "Parking available at most monasteries"
      ],
      cost: "₹15-25 per km for private vehicle",
      tips: "Carry valid driving license and vehicle documents"
    }
  ];

  const localTransport = [
    {
      title: "Shared Taxis (Sumo)",
      description: "Primary mode of transport connecting major towns",
      routes: ["Gangtok ↔ Pelling", "Gangtok ↔ Ravangla", "Gangtok ↔ Yuksom"],
      cost: "₹150-400 depending on destination",
      tips: "Frequent services, no advance booking needed"
    },
    {
      title: "Private Taxis",
      description: "Comfortable option for monastery visits",
      routes: ["Custom routes to monasteries", "Full-day monastery tours", "Multi-day packages"],
      cost: "₹12-18 per km + driver charges",
      tips: "Negotiate full-day rates for multiple monastery visits"
    },
    {
      title: "Local Buses",
      description: "Government buses connecting major routes",
      routes: ["Limited routes to major monasteries", "Budget-friendly option"],
      cost: "₹20-80 per journey",
      tips: "Limited frequency, check schedules in advance"
    }
  ];

  const bestTimes = [
    {
      season: "Peak Season",
      months: "October - December",
      weather: "Clear skies, excellent visibility",
      pros: ["Perfect mountain views", "Pleasant weather", "All routes accessible"],
      cons: ["Higher accommodation costs", "Crowded tourist spots"]
    },
    {
      season: "Spring Season", 
      months: "March - May",
      weather: "Mild and comfortable",
      pros: ["Rhododendron blooms", "Moderate crowds", "Good for photography"],
      cons: ["Occasional afternoon showers", "Some high-altitude areas still cold"]
    },
    {
      season: "Monsoon Season",
      months: "June - September", 
      weather: "Heavy rainfall, misty conditions",
      pros: ["Lush green landscapes", "Lowest accommodation rates", "Spiritual monsoon atmosphere"],
      cons: ["Landslide risks", "Limited visibility", "Some roads may be blocked"]
    }
  ];

  const essentialTips = [
    {
      icon: AlertTriangle,
      title: "Permits Required",
      details: "Inner Line Permit (ILP) required for non-Indians. Indians need valid ID proof."
    },
    {
      icon: Phone,
      title: "Connectivity",
      details: "Mobile network can be patchy in remote areas. Download offline maps."
    },
    {
      icon: Info,
      title: "Cash & ATMs",
      details: "Limited ATMs in remote areas. Carry sufficient cash for monastery visits."
    },
    {
      icon: Clock,
      title: "Monastery Hours",
      details: "Most monasteries open 6 AM - 6 PM. Some close during lunch hours."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary via-primary-glow to-accent text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Travel & Transport
          </h1>
          <p className="text-xl text-white/90 leading-relaxed max-w-3xl">
            Your complete guide to reaching Sikkim's sacred monasteries. Plan your spiritual journey with detailed transport information, routes, and local travel tips.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 space-y-16">
        {/* How to Reach Sikkim */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-8">How to Reach Sikkim</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {transportOptions.map((option, index) => (
              <div key={index} className="monastery-card p-6 hover:scale-105">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <option.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{option.title}</h3>
                    <p className="text-sm text-muted-foreground">{option.duration}</p>
                  </div>
                </div>
                
                <div className="mb-4">
                  <p className="font-medium text-foreground mb-2">{option.route}</p>
                  <ul className="space-y-1">
                    {option.details.map((detail, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground">• {detail}</li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-border pt-4">
                  <p className="text-sm font-medium text-foreground mb-1">
                    Cost: <span className="text-accent">{option.cost}</span>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    💡 {option.tips}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Local Transport */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-8">Local Transport in Sikkim</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {localTransport.map((transport, index) => (
              <div key={index} className="monastery-card p-6 hover:scale-105">
                <h3 className="text-xl font-bold text-foreground mb-3">{transport.title}</h3>
                <p className="text-muted-foreground mb-4">{transport.description}</p>
                
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-foreground mb-2">Popular Routes:</h4>
                    <ul className="space-y-1">
                      {transport.routes.map((route, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground">• {route}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-border pt-3">
                    <p className="text-sm font-medium text-foreground mb-1">
                      Cost: <span className="text-accent">{transport.cost}</span>
                    </p>
                    <p className="text-sm text-muted-foreground">
                      💡 {transport.tips}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Best Time to Visit */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-8">Best Time to Visit</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {bestTimes.map((time, index) => (
              <div key={index} className="monastery-card p-6 hover:scale-105">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-foreground">{time.season}</h3>
                  <p className="text-accent font-medium">{time.months}</p>
                  <p className="text-sm text-muted-foreground mt-1">{time.weather}</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-green-600 mb-2">Advantages:</h4>
                    <ul className="space-y-1">
                      {time.pros.map((pro, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground">✓ {pro}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-medium text-orange-600 mb-2">Considerations:</h4>
                    <ul className="space-y-1">
                      {time.cons.map((con, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground">⚠ {con}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Essential Travel Tips */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-8">Essential Travel Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {essentialTips.map((tip, index) => (
              <div key={index} className="monastery-card p-6 hover:scale-105">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <tip.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-2">{tip.title}</h3>
                    <p className="text-muted-foreground">{tip.details}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact & Emergency */}
        <section className="monastery-card p-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">Emergency Contacts & Helplines</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Important Numbers</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Police: 100</li>
                <li>• Medical Emergency: 108</li>
                <li>• Tourist Helpline: 1363</li>
                <li>• Sikkim Tourism: +91-3592-202981</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Travel Support</h3>
              <div className="space-y-3">
                <button className="prayer-button w-full">
                  Get Travel Assistance
                </button>
                <button className="prayer-button golden-accent w-full">
                  Download Offline Maps
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}