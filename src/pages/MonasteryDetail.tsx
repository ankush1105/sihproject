import React from "react";
import { useParams, Link } from "react-router-dom";
import { MapPin, Clock, Calendar, ArrowLeft, ExternalLink, Camera } from "lucide-react";
import encheyImg from "@/assets/hero/enchey.jpg";
import rumtekImg from "@/assets/hero/rumtek.jpg";
import tashiImg from "@/assets/hero/tashiding.jpg";
import phodonImg from "@/assets/hero/phodong.jpg";
import { Description } from "@radix-ui/react-toast";

// Mock detailed data
const mockMonasteryDetails = {
  "1": {
    name: "Enchey Monastery",
    district: "Gangtok",
    founded: "1909 (rebuilt)",
    description: "Enchey Monastery stands as a beacon of spiritual tranquility above Gangtok. Originally built in 1840 and rebuilt in 1909, this sacred site is associated with Lama Druptob Karpo, a renowned tantric master. The monastery belongs to the Nyingma order and houses beautiful murals, statues, and a peaceful meditation hall where monks perform daily prayers and rituals.",
    image: encheyImg,
    latitude: 27.341,
    longitude: 88.619,
    visitingHours: "6:00 AM - 6:00 PM",
    established: "1909",
    order: "Nyingma",
    significance: "Associated with Lama Druptob Karpo, a famous tantric master",
    festivals: ["Cham Dance during Pang Lhabsol", "Losar (Tibetan New Year)"],
    routes: [
      { mode: "Taxi", duration: "15 min", from: "MG Marg, Gangtok", notes: "Uphill road; best in mornings" },
      { mode: "Walking", duration: "45 min", from: "Gangtok City Center", notes: "Steep uphill walk, good for fitness enthusiasts" }
    ]
  },
  "2": {
    name: "Rumtek Monastery", 
    district: "East Sikkim",
    founded: "16th century (rebuilt 1960s)",
    description: "Rumtek Monastery, also known as the Dharma Chakra Centre, is one of the largest monasteries in Sikkim and serves as the seat of the Karmapa. The monastery houses precious artifacts including ancient statues, thangkas, and manuscripts. Built in traditional Tibetan architecture, it features ornate decorations and serves as an important center for Buddhist learning and meditation.",
    image: rumtekImg,
    latitude: 27.315,
    longitude: 88.62,
    visitingHours: "7:00 AM - 5:00 PM",
    established: "1960s",
    order: "Kagyu",
    significance: "Sect of the 16th Karmapa",
    festivals: ["Tibetan New Year", "Buddha Purnima", "Kagyu festivals"],
    routes: [
      { mode: "Shared cab", duration: "1 hr", from: "Gangtok Taxi Stand", notes: "Frequent services till evening" },
      { mode: "Private taxi", duration: "45 min", from: "Gangtok", notes: "Most convenient option" }
    ]
  },
  "3":{
    name: "Pemayangste Monastery",
    district: "West Sikkim",
    founded: "1647",
    description: "It was originally a small shrine called 'TSANGKHANG’ built by LHATSUN CHENPO on the spot west of the present monastery in the year 1650-51. Later, Chogyal Chagdor Namgyal and Lama Khanchhen Rolpai Dorjee (First Head Lama of Pemayangste Monastery) shifted this Lhakhang to its Present site and reestablish it in 1705 AD.",
    image: rumtekImg,
    latitude: 27.304530,
    longtitude: 88.452045,
    visitingHours: "9:00 AM - 6:00 PM",
    established: "1950",
    order: "Nyingma",
    significance: "Nyingma sect of Mahayana Buddhism",
    festivals: ["Guru Drakmar Chham","Pang Lhabsol", "Lueden"],
    routes: [
      {mode: "Shared cab", duration: "3 hrs 45 mins", from: "Gangtok Taxi Stand", notes: "Services available everyday"}
    ]
  },
  "4":{
    name: "Tashiding Monastery",
    district: "West Sikkim",
    founded: "1651 AD",
    description: "Tashiding hill, as per Sikkimese Buddhism is the naval point of all the holy places in Sikkim. The Saint Padmasambhava made his miraculous visit  to this hill in 8th Century AD along with his retinue of followers and recognised it to be the heart of the holy places of Sikkim",
    image: tashiImg,
    latitude: 27.304530,
    longtitude: 88.452045,
    visitingHours: "9:00 AM - 6:00 PM",
    established: "1716 AD",
    order: "Nyingma",
    significance: "Nyingma sect of Mahayana Buddhism",
    festivals: ["Guru Drakmar Chham","Pang Lhabsol", "Lueden"],
    routes: [
      {mode: "Shared cab", duration: "3 hrs 45 mins", from: "Gangtok Taxi Stand", notes: "Services available everyday"}
    ]
  },
  "5":{
    name: "Phodong Monastery",
    district: "North Sikkim",
    founded: "1740 AD",
    description: "Phodong Monastery is one of the important places of tourist interests in North Sikkim. Durning the course of reconstruction of this monastery the experts of Delhi National Mueseum Institute extracted the old fresco painting before dismantling the old stucture and it was preserverd by the department for restoration in the new building.",
    image: phodonImg,
    latitude: 27.304530,
    longtitude: 88.452045,
    visitingHours: "9:00 AM - 6:00 PM",
    established: "1717",
    order: "Kagyud",
    significance: "One of the major and oldest Kagyud sect monatery in north Sikkim founded by the fourth king Gyurmed Namgyal.",
    festivals: ["Guru Drakmar Chham","Pang Lhabsol", "Lueden"],
    routes: [
      {mode: "Shared cab", duration: "3 hrs 45 mins", from: "Gangtok Taxi Stand", notes: "Services available everyday"}
    ]
  }
};

export default function MonasteryDetail() {
  const { id } = useParams<{ id: string }>();
  const monastery = id ? mockMonasteryDetails[id as keyof typeof mockMonasteryDetails] : null;

  if (!monastery) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Monastery not found</h2>
          <Link to="/monasteries" className="prayer-button">
            Back to Monasteries
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[60vh] overflow-hidden">
        <img
          src={monastery.image}
          alt={monastery.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="container mx-auto">
            <Link
              to="/monasteries"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Monasteries
            </Link>
            
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="w-5 h-5 text-accent" />
              <span className="text-accent font-medium">{monastery.district}</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {monastery.name}
            </h1>
            
            <div className="flex flex-wrap gap-4 text-white/90">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Established {monastery.established}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{monastery.visitingHours}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="monastery-card p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">About the Monastery</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {monastery.description}
              </p>
            </div>

            <div className="monastery-card p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">Cultural Significance</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Religious Order</h3>
                  <p className="text-muted-foreground">{monastery.order}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Historical Significance</h3>
                  <p className="text-muted-foreground">{monastery.significance}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Major Festivals</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    {monastery.festivals.map((festival, index) => (
                      <li key={index}>{festival}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="monastery-card p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">Virtual Tour</h2>
              <div className="bg-muted rounded-lg h-64 flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <Camera className="w-12 h-12 mx-auto mb-4" />
                  <p className="text-lg font-medium">360° Virtual Tour</p>
                  <p className="text-sm">Experience the monastery from anywhere</p>
                  <a href="https://www.360cities.net/en/image/pemayangste-monastery-in-sikkim?utm_source=chatgpt.com">
                    <button className="prayer-button mt-4">
                    Launch Virtual Tour
                    </button>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="monastery-card p-6">
              <h3 className="text-xl font-bold text-foreground mb-4">Visit Information</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Location</h4>
                  <p className="text-muted-foreground">{monastery.district}, Sikkim</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Visiting Hours</h4>
                  <p className="text-muted-foreground">{monastery.visitingHours}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Founded</h4>
                  <p className="text-muted-foreground">{monastery.founded}</p>
                </div>
              </div>
              
              {monastery.latitude && monastery.longitude && (
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${monastery.latitude},${monastery.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="prayer-button w-full mt-6 flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open in Maps
                </a>
              )}
            </div>

            <div className="monastery-card p-6">
              <h3 className="text-xl font-bold text-foreground mb-4">How to Reach</h3>
              <div className="space-y-4">
                {monastery.routes.map((route, index) => (
                  <div key={index} className="border-l-4 border-accent pl-4">
                    <h4 className="font-semibold text-foreground">
                      {route.mode} • {route.duration}
                    </h4>
                    <p className="text-sm text-muted-foreground mb-1">
                      From {route.from}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {route.notes}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="monastery-card p-6">
              <h3 className="text-xl font-bold text-foreground mb-4">Plan Your Visit</h3>
              <div className="space-y-3">
                <Link to="/calendar" className="prayer-button w-full text-center block">
                  View Festival Calendar
                </Link>
                <Link to="/travel" className="prayer-button golden-accent w-full text-center block">
                  Travel Information
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
