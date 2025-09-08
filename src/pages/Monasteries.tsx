import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, Clock, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import encheyImg from "@/assets/hero/enchey.jpg";
import rumtekImg from "@/assets/hero/rumtek.jpg";
import pemayangseImg from "@/assets/hero/pemayangtse.jpg";
import tashidingImg from "@/assets/hero/tashiding.jpg";
import phodonImg from "@/assets/hero/phodong.jpg";

// Mock data - in real app this would come from API
const mockMonasteries = [
  {
    id: "1",
    name: "Enchey Monastery",
    district: "Gangtok",
    founded: "1909 (rebuilt)",
    description: "A 200-year-old sacred site above Gangtok associated with Lama Druptob Karpo. Known for its beautiful architecture and peaceful meditation halls.",
    image: encheyImg,
    established: "1909",
    visitingHours: "6:00 AM - 6:00 PM"
  },
  {
    id: "2", 
    name: "Rumtek Monastery",
    district: "East Sikkim",
    founded: "16th century (rebuilt 1960s)",
    description: "Seat of the Karmapa, also known as the Dharma Chakra Centre. This magnificent monastery houses precious artifacts and serves as a major pilgrimage site.",
    image: rumtekImg,
    established: "1960s",
    visitingHours: "7:00 AM - 5:00 PM"
  },
  {
    id: "3",
    name: "Pemayangtse Monastery", 
    district: "Pelling",
    founded: "1705",
    description: "One of the oldest monasteries in Sikkim, offering stunning views of Kanchenjunga. Famous for its wooden sculptures and traditional architecture.",
    image: pemayangseImg,
    established: "1705",
    visitingHours: "6:30 AM - 5:30 PM"
  },
  {
    id: "4",
    name: "Tashiding Monastery",
    district: "West Sikkim", 
    founded: "1717",
    description: "Most sacred monastery of Sikkim, located on a hilltop between two rivers. Known for its annual Bumchu ceremony and spiritual significance.",
    image: tashidingImg,
    established: "1717",
    visitingHours: "6:00 AM - 6:00 PM"
  },
  {
    id: "5",
    name: "Phodong Monastery",
    district: "North Sikkim", 
    founded: "1740 AD",
    description: "Phodong Monastery is one of the important places of tourist interests in North Sikkim. Durning the course of reconstruction of this monastery the experts of Delhi National Mueseum Institute extracted the old fresco painting before dismantling the old stucture and it was preserverd by the department for restoration in the new building",
    image: phodonImg,
    established: "1717",
    visitingHours: "6:00 AM - 6:00 PM"
  }
];

export default function Monasteries() {
  const [monasteries, setMonasteries] = useState(mockMonasteries);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredMonasteries, setFilteredMonasteries] = useState(mockMonasteries);

  useEffect(() => {
    const filtered = monasteries.filter(monastery =>
      monastery.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      monastery.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
      monastery.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredMonasteries(filtered);
  }, [searchQuery, monasteries]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="bg-gradient-to-br from-primary via-primary-glow to-accent text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Sacred Monasteries of Sikkim
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
              Discover ancient wisdom, timeless architecture, and spiritual heritage preserved through centuries in the lap of the Himalayas.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Search Section */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search monasteries by name, location, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border border-input rounded-xl bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-lg"
            />
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-8">
          <p className="text-muted-foreground">
            {filteredMonasteries.length === mockMonasteries.length 
              ? `Showing all ${filteredMonasteries.length} monasteries`
              : `Found ${filteredMonasteries.length} monasteries matching "${searchQuery}"`
            }
          </p>
        </div>

        {/* Monasteries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMonasteries.map((monastery) => (
            <Link
              key={monastery.id}
              to={`/monasteries/${monastery.id}`}
              className="monastery-card p-0 overflow-hidden group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={monastery.image}
                  alt={monastery.name}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm font-medium">{monastery.district}</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {monastery.name}
                </h3>
                
                <p className="text-muted-foreground mb-4 line-clamp-3 leading-relaxed">
                  {monastery.description}
                </p>

                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>Est. {monastery.established}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span className="text-xs">{monastery.visitingHours}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* No Results */}
        {filteredMonasteries.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-semibold text-foreground mb-4">No monasteries found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your search terms or browse all monasteries.
            </p>
            <button
              onClick={() => setSearchQuery("")}
              className="prayer-button"
            >
              Show All Monasteries
            </button>
          </div>
        )}
      </div>
    </div>
  );
}