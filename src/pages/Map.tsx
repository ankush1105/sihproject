import React from "react";
import { MapPin, Navigation, Info } from "lucide-react";

export default function Map() {
  const monasteries = [
    { name: "Enchey Monastery", lat: 27.341, lng: 88.619, district: "Gangtok" },
    { name: "Rumtek Monastery", lat: 27.315, lng: 88.62, district: "East Sikkim" },
    { name: "Pemayangtse Monastery", lat: 27.212, lng: 88.212, district: "Pelling" },
    { name: "Tashiding Monastery", lat: 27.344, lng: 88.273, district: "West Sikkim" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary via-primary-glow to-accent text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Interactive Monastery Map
          </h1>
          <p className="text-xl text-white/90 leading-relaxed max-w-3xl">
            Explore the sacred geography of Sikkim's monasteries. Navigate ancient pilgrimage routes and discover the spiritual landscape of the Himalayas.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map Area */}
          <div className="lg:col-span-2">
            <div className="monastery-card p-8 h-96 lg:h-[600px]">
              <div className="w-full h-full bg-gradient-to-br from-muted to-muted/50 rounded-lg flex items-center justify-center relative overflow-hidden">
                {/* Placeholder for interactive map */}
                <div className="text-center text-muted-foreground">
                  <MapPin className="w-16 h-16 mx-auto mb-4 text-primary" />
                  <h3 className="text-xl font-semibold mb-2">Interactive Map Coming Soon</h3>
                  <p className="mb-4">
                    Integration with Mapbox or Google Maps for detailed monastery locations, 
                    routes, and real-time navigation.
                  </p>
                  <div className="inline-flex items-center gap-2 text-sm bg-accent/10 text-accent px-3 py-1 rounded-full">
                    <Info className="w-4 h-4" />
                    Add VITE_MAPBOX_TOKEN to enable full map features
                  </div>
                </div>

                {/* Decorative monastery locations */}
                <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-primary rounded-full shadow-lg animate-pulse" />
                <div className="absolute top-1/2 right-1/3 w-3 h-3 bg-accent rounded-full shadow-lg animate-pulse" />
                <div className="absolute bottom-1/3 left-1/2 w-3 h-3 bg-secondary rounded-full shadow-lg animate-pulse" />
                <div className="absolute top-2/3 left-1/4 w-3 h-3 bg-primary-glow rounded-full shadow-lg animate-pulse" />
              </div>
            </div>
          </div>

          {/* Monastery List */}
          <div className="space-y-6">
            <div className="monastery-card p-6">
              <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Navigation className="w-5 h-5 text-primary" />
                Sacred Locations
              </h2>
              <div className="space-y-4">
                {monasteries.map((monastery, index) => (
                  <div key={index} className="group cursor-pointer">
                    <div className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {monastery.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        {monastery.district}
                      </p>
                      <div className="text-xs text-muted-foreground font-mono">
                        {monastery.lat}, {monastery.lng}
                      </div>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${monastery.lat},${monastery.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-primary hover:text-primary-glow mt-2 transition-colors"
                      >
                        <MapPin className="w-3 h-3" />
                        Open in Maps
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="monastery-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Map Features</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  Monastery locations
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full" />
                  Travel routes
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-secondary rounded-full" />
                  Nearby attractions
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-muted rounded-full" />
                  Transport hubs
                </li>
              </ul>
            </div>

            <div className="monastery-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="prayer-button w-full">
                  Plan Pilgrimage Route
                </button>
                <button className="prayer-button golden-accent w-full">
                  Find Nearby Transport
                </button>
                <button className="prayer-button w-full bg-muted text-muted-foreground hover:bg-muted/80">
                  Download Offline Map
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
