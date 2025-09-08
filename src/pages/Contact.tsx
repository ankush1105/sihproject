import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, Users, Camera, CheckCircle } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    contactType: "general"
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const contactTypes = [
    { value: "general", label: "General Inquiry" },
    { value: "monastery", label: "Monastery Partnership" },
    { value: "media", label: "Media & Press" },
    { value: "technical", label: "Technical Support" },
    { value: "collaboration", label: "Collaboration" }
  ];

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      details: "hello@monastery360.example",
      description: "For general inquiries and support"
    },
    {
      icon: Phone,
      title: "Call Us",
      details: "+91-00000-00000",
      description: "Available Mon-Fri, 9 AM - 6 PM IST"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: "Gangtok, Sikkim, India",
      description: "By appointment only"
    },
    {
      icon: Clock,
      title: "Response Time",
      details: "24-48 hours",
      description: "We aim to respond quickly"
    }
  ];

  const quickActions = [
    {
      icon: Users,
      title: "Monastery Admins",
      description: "Partner with us to showcase your monastery",
      action: "Request Partnership",
      color: "text-blue-600"
    },
    {
      icon: Camera,
      title: "Content Contributors",
      description: "Share photos, stories, or historical documents",
      action: "Start Contributing",
      color: "text-green-600"
    },
    {
      icon: MessageSquare,
      title: "Feedback",
      description: "Help us improve the platform",
      action: "Give Feedback",
      color: "text-purple-600"
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "", contactType: "general" });
    }, 3000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary via-primary-glow to-accent text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-white/90 leading-relaxed max-w-3xl">
            We're here to help monasteries, travelers, researchers, and anyone interested in Sikkim's Buddhist heritage. Reach out to us for partnerships, support, or collaboration opportunities.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="monastery-card p-8">
              <h2 className="text-2xl font-bold text-foreground mb-8">Send us a Message</h2>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Your full name"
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
                      Contact Type
                    </label>
                    <select
                      value={formData.contactType}
                      onChange={(e) => handleInputChange("contactType", e.target.value)}
                      className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      {contactTypes.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => handleInputChange("subject", e.target.value)}
                      className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Brief subject of your message"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={6}
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="prayer-button w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="text-center py-12">
                  <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-600" />
                  <h3 className="text-2xl font-bold text-foreground mb-4">Message Sent!</h3>
                  <p className="text-muted-foreground mb-6">
                    Thank you for reaching out. We'll get back to you within 24-48 hours.
                  </p>
                  <div className="inline-flex items-center gap-2 text-sm bg-green-100 text-green-700 px-4 py-2 rounded-full">
                    <CheckCircle className="w-4 h-4" />
                    We'll respond soon
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Information */}
            <div className="monastery-card p-6">
              <h3 className="text-xl font-bold text-foreground mb-6">Get in Touch</h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{info.title}</h4>
                      <p className="text-primary font-medium">{info.details}</p>
                      <p className="text-sm text-muted-foreground">{info.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="monastery-card p-6">
              <h3 className="text-xl font-bold text-foreground mb-6">Quick Actions</h3>
              <div className="space-y-4">
                {quickActions.map((action, index) => (
                  <div key={index} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-3 mb-2">
                      <action.icon className={`w-5 h-5 ${action.color}`} />
                      <h4 className="font-semibold text-foreground">{action.title}</h4>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{action.description}</p>
                    <button className="text-sm prayer-button w-full">
                      {action.action}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ */}
            <div className="monastery-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Frequently Asked</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <h4 className="font-medium text-foreground mb-1">How can monasteries join the platform?</h4>
                  <p className="text-muted-foreground">Contact us directly to discuss partnership opportunities and documentation processes.</p>
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-1">Is the platform free to use?</h4>
                  <p className="text-muted-foreground">Yes, our platform is free for all visitors. We support sustainable tourism through partnerships.</p>
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-1">Can I contribute content?</h4>
                  <p className="text-muted-foreground">Absolutely! Visit our contributions page to share stories, photos, or historical documents.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}