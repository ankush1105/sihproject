import React, { useState } from "react";
import { Camera, FileText, Heart, MessageSquare, Upload, Send, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock recent contributions
const mockContributions = [
  {
    id: "1",
    name: "Tenzin Norbu",
    type: "story",
    title: "My grandfather's memories of Rumtek",
    message: "My grandfather shared beautiful stories about the construction of Rumtek Monastery in the 1960s. He worked as a carpenter and witnessed the dedication of the monks...",
    timestamp: "2 hours ago",
    verified: true
  },
  {
    id: "2", 
    name: "Sarah Chen",
    type: "photo",
    title: "Enchey Monastery during Losar",
    message: "Captured these photos during the Tibetan New Year celebrations. The prayer flags and decorations create such a vibrant atmosphere...",
    timestamp: "1 day ago",
    verified: true
  },
  {
    id: "3",
    name: "Pemba Sherpa",
    type: "document",
    title: "Historical records from Tashiding",
    message: "Found old documents about Tashiding Monastery's founding in my family archives. These might be valuable for historical research...",
    timestamp: "3 days ago",
    verified: false
  }
];

const contributionTypes = [
  {
    key: "story",
    icon: MessageSquare,
    title: "Share Your Story",
    description: "Personal experiences, family memories, or cultural insights about monasteries",
    color: "text-blue-600"
  },
  {
    key: "photo",
    icon: Camera,
    title: "Submit Photos",
    description: "Historical photos, festival images, or architectural documentation",
    color: "text-green-600"
  },
  {
    key: "document",
    icon: FileText,
    title: "Historical Documents",
    description: "Manuscripts, records, or other historical materials related to monasteries",
    color: "text-purple-600"
  },
  {
    key: "feedback",
    icon: Heart,
    title: "Feedback & Suggestions",
    description: "Help us improve the platform or suggest new features",
    color: "text-red-600"
  }
];

export default function Contributions() {
  const [selectedType, setSelectedType] = useState("story");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    title: "",
    message: "",
    agreeToTerms: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreeToTerms) return;

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", title: "", message: "", agreeToTerms: false });
    }, 3000);
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const selectedTypeData = contributionTypes.find(type => type.key === selectedType);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary via-primary-glow to-accent text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Contribute to Heritage
          </h1>
          <p className="text-xl text-white/90 leading-relaxed max-w-3xl">
            Help preserve Sikkim's monastic heritage by sharing your stories, photos, documents, and knowledge. Every contribution enriches our collective understanding of this sacred tradition.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contribution Form */}
          <div className="lg:col-span-2">
            <div className="monastery-card p-8">
              <h2 className="text-2xl font-bold text-foreground mb-8">Make a Contribution</h2>

              {/* Contribution Type Selection */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {contributionTypes.map((type) => (
                  <button
                    key={type.key}
                    onClick={() => setSelectedType(type.key)}
                    className={cn(
                      "p-4 rounded-lg border transition-all duration-300 text-left",
                      selectedType === type.key
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <type.icon className={cn("w-5 h-5", type.color)} />
                      <h3 className="font-semibold text-foreground">{type.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">{type.description}</p>
                  </button>
                ))}
              </div>

              {/* Form */}
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Title/Subject *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.title}
                      onChange={(e) => handleInputChange("title", e.target.value)}
                      className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder={selectedTypeData ? `${selectedTypeData.title} - Brief title` : "Brief title"}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Your Contribution *
                    </label>
                    <textarea
                      required
                      rows={6}
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                      placeholder="Share your story, describe your photos, provide details about documents, or give us your feedback..."
                    />
                  </div>

                  {selectedType === "photo" || selectedType === "document" && (
                    <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                      <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                      <h3 className="font-semibold text-foreground mb-2">Upload Files</h3>
                      <p className="text-muted-foreground mb-4">
                        Drag and drop your files here, or click to browse
                      </p>
                      <button
                        type="button"
                        className="prayer-button"
                      >
                        Choose Files
                      </button>
                      <p className="text-xs text-muted-foreground mt-2">
                        Supported formats: JPG, PNG, PDF (max 10MB per file)
                      </p>
                    </div>
                  )}

                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="agreeToTerms"
                      checked={formData.agreeToTerms}
                      onChange={(e) => handleInputChange("agreeToTerms", e.target.checked)}
                      className="mt-1"
                      required
                    />
                    <label htmlFor="agreeToTerms" className="text-sm text-muted-foreground">
                      I agree to the terms and conditions and give permission to use this contribution 
                      for the preservation and promotion of Sikkim's monastic heritage. I confirm that 
                      I have the right to share this content.
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting || !formData.agreeToTerms}
                    className="prayer-button w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Submit Contribution
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="text-center py-12">
                  <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-600" />
                  <h3 className="text-2xl font-bold text-foreground mb-4">Thank You!</h3>
                  <p className="text-muted-foreground mb-6">
                    Your contribution has been submitted successfully. Our team will review it and 
                    get back to you within 2-3 business days.
                  </p>
                  <div className="inline-flex items-center gap-2 text-sm bg-green-100 text-green-700 px-4 py-2 rounded-full">
                    <CheckCircle className="w-4 h-4" />
                    Contribution submitted for review
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="monastery-card p-6">
              <h3 className="text-xl font-bold text-foreground mb-4">Recent Contributions</h3>
              <div className="space-y-4">
                {mockContributions.map((contribution) => (
                  <div key={contribution.id} className="border-l-4 border-accent pl-4">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-foreground text-sm">{contribution.name}</h4>
                      {contribution.verified && (
                        <CheckCircle className="w-3 h-3 text-green-600" />
                      )}
                    </div>
                    <p className="text-sm font-medium text-accent mb-1">{contribution.title}</p>
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                      {contribution.message}
                    </p>
                    <span className="text-xs text-muted-foreground">{contribution.timestamp}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="monastery-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Contribution Guidelines</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Ensure content is respectful and culturally sensitive</li>
                <li>• Historical accuracy is valued - provide sources when possible</li>
                <li>• High-quality photos and clear scans preferred</li>
                <li>• Personal stories add unique value to our archives</li>
                <li>• All contributions are reviewed before publication</li>
              </ul>
            </div>

            <div className="monastery-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Recognition</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Contributors are credited in our archives and may be featured in our newsletter 
                and social media channels (with permission).
              </p>
              <button className="prayer-button w-full golden-accent">
                View Contributors Hall
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}