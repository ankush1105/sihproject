import React, { useState } from "react";
import { Search, Filter, FileText, Image, Video, Music, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import manuImg from "@/assets/hero/ancient_manuscript.jpg";
import sacredImg from "@/assets/hero/sacred_mural_documentation.jpg";
import paintImg from "@/assets/hero/Thangka_Painting.jpg";
import festivImg from "@/assets/hero/festival_documentation.jpg";
import archiImg from "@/assets/hero/architectural_blueprint.png";
import chanImg from "@/assets/hero/chanting.jpg";

// Mock archive data
const mockArchives = [
  {
    id: "1",
    title: "Ancient Manuscripts Collection",
    type: "manuscript",
    monastery: "Pemayangtse Monastery",
    year: "1705-1800",
    description: "Collection of ancient Buddhist texts written in traditional Tibetan script, including prayer books and philosophical treatises.",
    imageUrl: manuImg,
    views: 1234
  },
  {
    id: "2", 
    title: "Sacred Murals Documentation",
    type: "photo",
    monastery: "Rumtek Monastery",
    year: "1960-Present",
    description: "High-resolution photography documenting the intricate murals and wall paintings that adorn the monastery halls.",
    imageUrl: sacredImg,
    views: 987
  },
  {
    id: "3",
    title: "Thangka Painting Collection",
    type: "photo",
    monastery: "Enchey Monastery", 
    year: "1900-1950",
    description: "Traditional Tibetan Buddhist paintings on cotton depicting various deities, mandalas, and spiritual scenes.",
    imageUrl: paintImg,
    views: 756
  },
  {
    id: "4",
    title: "Monastic Chanting Recordings",
    type: "audio",
    monastery: "Tashiding Monastery",
    year: "1980-2000", 
    description: "Recordings of traditional Buddhist chants and prayers performed during daily rituals and special ceremonies.",
    imageUrl: chanImg,
    views: 543
  },
  {
    id: "5",
    title: "Festival Documentation",
    type: "video",
    monastery: "Multiple Monasteries",
    year: "1990-2020",
    description: "Video documentation of major Buddhist festivals including Losar, Saga Dawa, and monastery-specific celebrations.",
    imageUrl: festivImg, 
    views: 1456
  },
  {
    id: "6",
    title: "Architectural Blueprints",
    type: "document", 
    monastery: "Rumtek Monastery",
    year: "1960s",
    description: "Original architectural plans and construction documents from the rebuilding of Rumtek Monastery in the 1960s.",
    imageUrl: archiImg,
    views: 321
  }
];

const typeIcons = {
  manuscript: FileText,
  photo: Image,
  video: Video, 
  audio: Music,
  document: FileText,
  other: FileText
};

const typeFilters = [
  { key: "all", label: "All Types" },
  { key: "manuscript", label: "Manuscripts" },
  { key: "photo", label: "Photography" },
  { key: "video", label: "Videos" },
  { key: "audio", label: "Audio" },
  { key: "document", label: "Documents" }
];

export default function Archives() {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [archives] = useState(mockArchives);

  const filteredArchives = archives.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.monastery.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = typeFilter === "all" || item.type === typeFilter;
    
    return matchesSearch && matchesType;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary via-primary-glow to-accent text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Digital Archives
          </h1>
          <p className="text-xl text-white/90 leading-relaxed max-w-3xl">
            Preserving centuries of Buddhist heritage through digital documentation. Explore ancient manuscripts, sacred art, architectural details, and cultural practices.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Search and Filters */}
        <div className="mb-12 space-y-6">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search archives by title, monastery, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-input rounded-xl bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-lg"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3 justify-center">
            {typeFilters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setTypeFilter(filter.key)}
                className={cn(
                  "px-4 py-2 rounded-lg transition-all duration-300",
                  typeFilter === filter.key
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                )}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-8">
          <p className="text-muted-foreground">
            {filteredArchives.length === archives.length 
              ? `Showing all ${filteredArchives.length} archive items`
              : `Found ${filteredArchives.length} items ${searchQuery ? `matching "${searchQuery}"` : ''} ${typeFilter !== 'all' ? `in ${typeFilter} category` : ''}`
            }
          </p>
        </div>

        {/* Archives Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArchives.map((item) => {
            const IconComponent = typeIcons[item.type as keyof typeof typeIcons];
            
            return (
              <div key={item.id} className="monastery-card p-0 overflow-hidden group cursor-pointer">
                <div className="relative overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  <div className="absolute top-4 left-4">
                    <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-white text-sm">
                      <IconComponent className="w-4 h-4" />
                      <span className="capitalize">{item.type}</span>
                    </div>
                  </div>

                  <div className="absolute bottom-4 right-4">
                    <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm rounded-full px-2 py-1 text-white text-xs">
                      <Eye className="w-3 h-3" />
                      <span>{item.views}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  
                  <div className="text-sm text-accent mb-3">
                    {item.monastery} • {item.year}
                  </div>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
                    {item.description}
                  </p>

                  <button className="prayer-button w-full">
                    View Archive
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* No Results */}
        {filteredArchives.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-semibold text-foreground mb-4">No archives found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your search terms or browse all archives.
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => setSearchQuery("")}
                className="prayer-button"
              >
                Clear Search
              </button>
              <button
                onClick={() => setTypeFilter("all")}
                className="prayer-button golden-accent"
              >
                Show All Types
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}