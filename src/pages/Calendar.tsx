import React, { useState } from "react";
import { Calendar as CalendarIcon, MapPin, Clock, ExternalLink, Filter } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock events data with English/Hindi translations
const mockEvents = [
  {
    id: "1",
    title: { en: "Losar - Tibetan New Year", hi: "लोसार - तिब्बती नव वर्ष" },
    monastery: { en: "All Monasteries", hi: "सभी मठ" },
    startDate: "2025-02-09",
    endDate: "2025-02-11",
    description: { 
      en: "The most important festival in Tibetan Buddhism, celebrating the beginning of the new year with prayers, traditional dances, and community gatherings.",
      hi: "तिब्बती बौद्ध धर्म का सबसे महत्वपूर्ण त्योहार, प्रार्थनाओं, पारंपरिक नृत्यों और सामुदायिक सभाओं के साथ नए साल की शुरुआत का जश्न मनाता है।"
    },
    type: "festival",
    bookingRequired: false
  },
  {
    id: "2",
    title: { en: "Pang Lhabsol Festival", hi: "पांग ल्हाब्सोल उत्सव" },
    monastery: { en: "Enchey Monastery", hi: "एंचे मठ" },
    startDate: "2025-09-7",
    endDate: "2025-09-7",
    description: { 
      en: "Traditional festival honoring Khangchendzonga, featuring masked dances and cultural performances unique to Sikkim.",
      hi: "खांगचेंदज़ोंगा के सम्मान में पारंपरिक त्योहार, जिसमें मुखौटा नृत्य और सिक्किम के अनूठे सांस्कृतिक प्रदर्शन शामिल हैं।"
    },
    type: "festival",
    bookingRequired: true
  },
  {
    id: "3",
    title: { en: "Buddha Purnima", hi: "बुद्ध पूर्णिमा" },
    monastery: { en: "Rumtek Monastery", hi: "रुमटेक मठ" },
    startDate: "2025-05-24",
    endDate: "2025-05-24",
    description: { 
      en: "Celebration of Buddha's birth, enlightenment, and death with special prayers, meditation sessions, and teachings.",
      hi: "विशेष प्रार्थनाओं, ध्यान सत्रों और शिक्षाओं के साथ बुद्ध के जन्म, ज्ञान और मृत्यु का उत्सव।"
    },
    type: "religious",
    bookingRequired: false
  },
  {
    id: "4",
    title: { en: "Saga Dawa Festival", hi: "सागा दावा उत्सव" },
    monastery: { en: "Tashiding Monastery", hi: "ताशिदिंग मठ" },
    startDate: "2025-06-11",
    endDate: "2025-06-11",
    description: { 
      en: "Most sacred day for Buddhists commemorating Buddha's enlightenment with holy water ceremony and ritual prayers.",
      hi: "बौद्धों के लिए सबसे पवित्र दिन, पवित्र जल समारोह और अनुष्ठानिक प्रार्थनाओं के साथ बुद्ध के ज्ञानोदय की स्मृति में मनाया जाता है।"
    },
    type: "religious",
    bookingRequired: true
  },
  {
    id: "5",
    title: { en: "Drukpa Kunley Festival", hi: "द्रुकपा कुनले उत्सव" },
    monastery: { en: "Pemayangtse Monastery", hi: "पेमायांग्त्से मठ" },
    startDate: "2025-08-02",
    endDate: "2025-08-02",
    description: { 
      en: "Annual festival celebrating the patron saint of Bhutan with traditional mask dances and cultural performances.",
      hi: "पारंपरिक मुखौटा नृत्य और सांस्कृतिक प्रदर्शनों के साथ भूटान के संरक्षक संत का जश्न मनाने वाला वार्षिक उत्सव।"
    },
    type: "festival",
    bookingRequired: true
  },
  {
    id: "6",
    title: { en: "Monthly Prayer Ceremony", hi: "मासिक प्रार्थना समारोह" },
    monastery: { en: "Enchey Monastery", hi: "एंचे मठ" },
    startDate: "2025-03-12",
    endDate: "2025-03-12",
    description: { 
      en: "Regular monthly prayer ceremony open to devotees and visitors seeking blessings and spiritual guidance.",
      hi: "आशीर्वाद और आध्यात्मिक मार्गदर्शन चाहने वाले भक्तों और आगंतुकों के लिए खुला नियमित मासिक प्रार्थना समारोह।"
    },
    type: "ceremony",
    bookingRequired: false
  }
];

const eventTypes = [
  { key: "all", label: { en: "All Events", hi: "सभी कार्यक्रम" } },
  { key: "festival", label: { en: "Festivals", hi: "त्योहार" } },
  { key: "religious", label: { en: "Religious", hi: "धार्मिक" } },
  { key: "ceremony", label: { en: "Ceremonies", hi: "समारोह" } },
  { key: "donation", label: { en: "Support Monastery", hi: "मठ का समर्थन करें" } }
];

export default function Calendar() {
  const [selectedType, setSelectedType] = useState("all");
  const [events] = useState(mockEvents);
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const [showDonation, setShowDonation] = useState(false);

  const filteredEvents = selectedType === "donation" ? [] : events.filter(event => 
    selectedType === "all" || event.type === selectedType
  );

  const getText = (textObj: any) => {
    if (typeof textObj === 'string') return textObj;
    return textObj[language] || textObj.en;
  };

  const handleDonation = () => {
    // Simple donation without storing user data
    window.open('https://donate.stripe.com/test_example', '_blank');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case "festival":
        return "bg-accent/10 text-accent";
      case "religious":
        return "bg-primary/10 text-primary";
      case "ceremony":
        return "bg-secondary/10 text-secondary";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary via-primary-glow to-accent text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {language === "en" ? "Cultural Calendar 2025" : "सांस्कृतिक कैलेंडर 2025"}
              </h1>
              <p className="text-xl text-white/90 leading-relaxed max-w-3xl">
                {language === "en" 
                  ? "Experience the spiritual rhythm of Sikkim through sacred festivals, ceremonies, and religious observances. Plan your visit around these meaningful celebrations."
                  : "पवित्र त्योहारों, समारोहों और धार्मिक अनुष्ठानों के माध्यम से सिक्किम की आध्यात्मिक लय का अनुभव करें। इन अर्थपूर्ण उत्सवों के आसपास अपनी यात्रा की योजना बनाएं।"
                }
              </p>
            </div>
            <button 
              onClick={() => setLanguage(lang => lang === "en" ? "hi" : "en")}
              className="prayer-button px-4 py-2"
            >
              {language === "en" ? "हिन्दी" : "English"}
            </button>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Filters */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-3 justify-center">
            {eventTypes.map((type) => (
              <button
                key={type.key}
                onClick={() => {
                  setSelectedType(type.key);
                  if (type.key === "donation") {
                    setShowDonation(true);
                  } else {
                    setShowDonation(false);
                  }
                }}
                className={cn(
                  "px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-2",
                  selectedType === type.key
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                )}
              >
                <Filter className="w-4 h-4" />
                {getText(type.label)}
              </button>
            ))}
          </div>
        </div>

        {/* Donation Section */}
        {showDonation && (
          <div className="mb-12">
            <div className="monastery-card p-8 text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                {language === "en" ? "Support Our Monasteries" : "हमारे मठों का समर्थन करें"}
              </h2>
              <p className="text-muted-foreground mb-6 text-lg">
                {language === "en" 
                  ? "Your generous donations help preserve ancient traditions, maintain sacred spaces, and support the monastic community."
                  : "आपके उदार दान से प्राचीन परंपराओं को संरक्षित करने, पवित्र स्थानों को बनाए रखने और मठवासी समुदाय का समर्थन करने में मदद मिलती है।"
                }
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={handleDonation}
                  className="prayer-button golden-accent px-8 py-3 text-lg"
                >
                  {language === "en" ? "Donate Now" : "अभी दान करें"}
                </button>
                <button 
                  onClick={() => {setSelectedType("all"); setShowDonation(false);}}
                  className="prayer-button px-8 py-3 text-lg"
                >
                  {language === "en" ? "View Events" : "कार्यक्रम देखें"}
                </button>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                {language === "en" 
                  ? "All donations go directly to monastery maintenance and community support."
                  : "सभी दान सीधे मठ के रखरखाव और समुदायिक सहायता में जाते हैं।"
                }
              </p>
            </div>
          </div>
        )}

        {/* Events Grid */}
        {!showDonation && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredEvents.map((event) => (
              <div key={event.id} className="monastery-card p-6 hover:scale-105">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={cn(
                        "px-2 py-1 rounded-full text-xs font-medium capitalize",
                        getEventTypeColor(event.type)
                      )}>
                        {language === "en" 
                          ? event.type 
                          : event.type === "festival" ? "त्योहार" 
                          : event.type === "religious" ? "धार्मिक" 
                          : "समारोह"
                        }
                      </span>
                      {event.bookingRequired && (
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-600">
                          {language === "en" ? "Booking Required" : "बुकिंग आवश्यक"}
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {getText(event.title)}
                    </h3>
                  </div>
                  <CalendarIcon className="w-6 h-6 text-primary flex-shrink-0" />
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{getText(event.monastery)}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>
                      {formatDate(event.startDate)}
                      {event.startDate !== event.endDate && (
                        <>
                          {" - "}
                          {formatDate(event.endDate)}
                        </>
                      )}
                    </span>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed mb-6">
                  {getText(event.description)}
                </p>

                <div className="flex gap-3">
                  <button className="prayer-button flex-1">
                    {language === "en" ? "Learn More" : "और जानें"}
                  </button>
                  {event.bookingRequired && (
                    <button className="prayer-button golden-accent flex items-center gap-2">
                      <ExternalLink className="w-4 h-4" />
                      {language === "en" ? "Book Now" : "अभी बुक करें"}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* No Results */}
        {!showDonation && filteredEvents.length === 0 && (
          <div className="text-center py-16">
            <CalendarIcon className="w-16 h-16 mx-auto mb-6 text-muted-foreground" />
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              {language === "en" ? "No events found" : "कोई कार्यक्रम नहीं मिला"}
            </h3>
            <p className="text-muted-foreground mb-6">
              {language === "en" 
                ? "No events match the selected criteria. Try viewing all events."
                : "चयनित मापदंड से कोई कार्यक्रम मेल नहीं खाता। सभी कार्यक्रम देखने का प्रयास करें।"
              }
            </p>
            <button
              onClick={() => {setSelectedType("all"); setShowDonation(false);}}
              className="prayer-button"
            >
              {language === "en" ? "Show All Events" : "सभी कार्यक्रम दिखाएं"}
            </button>
          </div>
        )}

        {/* Additional Information */}
        {!showDonation && (
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="monastery-card p-6">
              <h3 className="text-xl font-bold text-foreground mb-4">
                {language === "en" ? "Planning Your Visit" : "अपनी यात्रा की योजना बनाना"}
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• {language === "en" 
                  ? "Festivals may span multiple days with different activities"
                  : "त्योहार विभिन्न गतिविधियों के साथ कई दिनों तक चल सकते हैं"
                }</li>
                <li>• {language === "en" 
                  ? "Arrive early for major festivals to secure good viewing spots"
                  : "अच्छी देखने की जगह सुरक्षित करने के लिए प्रमुख त्योहारों के लिए जल्दी पहुंचें"
                }</li>
                <li>• {language === "en" 
                  ? "Respect photography restrictions during sacred ceremonies"
                  : "पवित्र समारोहों के दौरान फोटोग्राफी प्रतिबंधों का सम्मान करें"
                }</li>
                <li>• {language === "en" 
                  ? "Dress modestly and remove shoes when entering monastery halls"
                  : "मठ हॉल में प्रवेश करते समय विनम्र कपड़े पहनें और जूते उतारें"
                }</li>
                <li>• {language === "en" 
                  ? "Some events require advance booking due to limited capacity"
                  : "सीमित क्षमता के कारण कुछ कार्यक्रमों के लिए अग्रिम बुकिंग आवश्यक है"
                }</li>
              </ul>
            </div>

            <div className="monastery-card p-6">
              <h3 className="text-xl font-bold text-foreground mb-4">
                {language === "en" ? "Contact Information" : "संपर्क जानकारी"}
              </h3>
              <p className="text-muted-foreground mb-4">
                {language === "en" 
                  ? "For event bookings and detailed schedules, contact the respective monasteries directly or reach out to our team."
                  : "कार्यक्रम बुकिंग और विस्तृत कार्यक्रम के लिए, संबंधित मठों से सीधे संपर्क करें या हमारी टीम से संपर्क करें।"
                }
              </p>
              <div className="space-y-2">
                <button className="prayer-button w-full">
                  {language === "en" ? "Contact Monasteries" : "मठों से संपर्क करें"}
                </button>
                <button className="prayer-button golden-accent w-full">
                  {language === "en" ? "Plan Pilgrimage Route" : "तीर्थयात्रा मार्ग की योजना बनाएं"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}