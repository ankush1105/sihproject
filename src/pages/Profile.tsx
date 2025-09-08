import React, { useState } from "react";
import { User, Mail, Calendar, MapPin, Settings, Heart, Camera, FileText, LogOut } from "lucide-react";

export default function Profile() {
  const [user] = useState({
    name: "Demo User",
    email: "demo@monastery360.com",
    joinDate: "March 2024",
    location: "Gangtok, Sikkim",
    role: "Heritage Enthusiast"
  });

  const [stats] = useState({
    contributions: 12,
    favoritesCount: 8,
    visitsPlanned: 3,
    storiesShared: 5
  });

  const activities = [
    {
      type: "contribution",
      title: "Shared photos from Enchey Monastery",
      date: "2 days ago",
      icon: Camera
    },
    {
      type: "favorite",
      title: "Added Rumtek Monastery to favorites",
      date: "1 week ago", 
      icon: Heart
    },
    {
      type: "story",
      title: "Submitted family story about Tashiding",
      date: "2 weeks ago",
      icon: FileText
    },
    {
      type: "visit",
      title: "Planned visit to Pemayangtse Monastery",
      date: "3 weeks ago",
      icon: MapPin
    }
  ];

  const favorites = [
    { name: "Rumtek Monastery", image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300" },
    { name: "Enchey Monastery", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300" },
    { name: "Tashiding Monastery", image: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=300" }
  ];

  const handleLogout = () => {
    // In real app, clear auth tokens
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary via-primary-glow to-accent text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <User className="w-12 h-12 text-white" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">{user.name}</h1>
              <p className="text-white/90 text-lg">{user.role}</p>
              <div className="flex items-center gap-4 mt-2 text-white/80">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{user.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>Joined {user.joinDate}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="monastery-card p-4 text-center">
                <div className="text-2xl font-bold text-primary mb-1">{stats.contributions}</div>
                <div className="text-sm text-muted-foreground">Contributions</div>
              </div>
              <div className="monastery-card p-4 text-center">
                <div className="text-2xl font-bold text-accent mb-1">{stats.favoritesCount}</div>
                <div className="text-sm text-muted-foreground">Favorites</div>
              </div>
              <div className="monastery-card p-4 text-center">
                <div className="text-2xl font-bold text-secondary mb-1">{stats.visitsPlanned}</div>
                <div className="text-sm text-muted-foreground">Visits Planned</div>
              </div>
              <div className="monastery-card p-4 text-center">
                <div className="text-2xl font-bold text-primary-glow mb-1">{stats.storiesShared}</div>
                <div className="text-sm text-muted-foreground">Stories Shared</div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="monastery-card p-6">
              <h2 className="text-xl font-bold text-foreground mb-6">Recent Activity</h2>
              <div className="space-y-4">
                {activities.map((activity, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <activity.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground">{activity.title}</h3>
                      <p className="text-sm text-muted-foreground">{activity.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Favorite Monasteries */}
            <div className="monastery-card p-6">
              <h2 className="text-xl font-bold text-foreground mb-6">Favorite Monasteries</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {favorites.map((monastery, index) => (
                  <div key={index} className="group cursor-pointer">
                    <div className="relative overflow-hidden rounded-lg mb-3">
                      <img
                        src={monastery.image}
                        alt={monastery.name}
                        className="w-full h-32 object-cover transition-transform group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <div className="absolute bottom-2 left-2">
                        <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                      </div>
                    </div>
                    <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                      {monastery.name}
                    </h3>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Info */}
            <div className="monastery-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Profile Information</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <User className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Name:</span>
                  <span className="text-sm text-foreground font-medium">{user.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Email:</span>
                  <span className="text-sm text-foreground font-medium">{user.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Location:</span>
                  <span className="text-sm text-foreground font-medium">{user.location}</span>
                </div>
              </div>
              
              <button className="prayer-button w-full mt-6 flex items-center justify-center gap-2">
                <Settings className="w-4 h-4" />
                Edit Profile
              </button>
            </div>

            {/* Quick Actions */}
            <div className="monastery-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="prayer-button w-full flex items-center gap-2">
                  <Camera className="w-4 h-4" />
                  Share Photos
                </button>
                <button className="prayer-button golden-accent w-full flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Write Story
                </button>
                <button className="prayer-button w-full flex items-center gap-2 bg-muted text-muted-foreground hover:bg-muted/80">
                  <MapPin className="w-4 h-4" />
                  Plan Visit
                </button>
              </div>
            </div>

            {/* Achievements */}
            <div className="monastery-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Achievements</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-2 rounded bg-yellow-50 border border-yellow-200">
                  <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                    <span className="text-xs text-white">🏆</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">First Contributor</p>
                    <p className="text-xs text-muted-foreground">Made your first contribution</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2 rounded bg-green-50 border border-green-200">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-xs text-white">📷</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Photo Curator</p>
                    <p className="text-xs text-muted-foreground">Shared 10+ photos</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="w-full p-3 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 transition-colors flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}