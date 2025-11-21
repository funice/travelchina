import React from 'react';
import { City, ServiceItem } from './types';
import { 
  Plane, 
  Hotel, 
  Ticket, 
  Map, 
  Smartphone, 
  Briefcase, 
  Utensils,
  Car 
} from 'lucide-react';

export const POPULAR_CITIES: City[] = [
  {
    name: "Shenzhen",
    description: "China's window to the world, featuring modern skyscrapers and the stunning Shenzhen Bay.",
    imageUrl: "https://images.unsplash.com/photo-1518523384333-c49a3953b63d?q=80&w=800&auto=format&fit=crop",
    tags: ["Innovation", "Skyscrapers", "Coastal"]
  },
  {
    name: "Shanghai",
    description: "The global financial hub, famous for the historic colonial architecture of The Bund.",
    imageUrl: "https://images.unsplash.com/photo-1548605950-0728d96d3c51?q=80&w=800&auto=format&fit=crop",
    tags: ["The Bund", "Nightlife", "Modernity"]
  },
  {
    name: "Hong Kong",
    description: "Asia's World City, offering the iconic Victoria Harbour views and a fusion of cultures.",
    imageUrl: "https://images.unsplash.com/photo-1506318164473-2dfd3ede3623?q=80&w=800&auto=format&fit=crop",
    tags: ["Victoria Harbour", "Shopping", "Dim Sum"]
  },
  {
    name: "Guangzhou",
    description: "The southern gateway, home to the towering Canton Tower (Xiao Man Yao) and rich trade history.",
    imageUrl: "https://images.unsplash.com/photo-1583493156682-74c6cb54b8b3?q=80&w=800&auto=format&fit=crop",
    tags: ["Canton Tower", "Food Capital", "History"]
  },
  {
    name: "Beijing",
    description: "The capital city, featuring the spiritual serenity of the Temple of Heaven.",
    imageUrl: "https://images.unsplash.com/photo-1599571234909-29ed5d1321d6?q=80&w=800&auto=format&fit=crop",
    tags: ["Temple of Heaven", "Forbidden City", "Culture"]
  },
  {
    name: "Zhangjiajie",
    description: "A surreal world of sandstone pillars at Tianmen Mountain National Park, the inspiration for Avatar.",
    imageUrl: "https://images.unsplash.com/photo-1626267930240-e62e6b566e99?q=80&w=800&auto=format&fit=crop",
    tags: ["Tianmen Mountain", "Nature", "Avatar"]
  },
  {
    name: "Guilin",
    description: "A landscape painting come to life with its famous Karst mountains and Li River.",
    imageUrl: "https://images.unsplash.com/photo-1532236204323-e84da65e2402?q=80&w=800&auto=format&fit=crop",
    tags: ["Karst Landscape", "Li River", "Serenity"]
  },
  {
    name: "Nanning",
    description: "The Green City, featuring the iconic Nanning International Convention Center and lush hills.",
    imageUrl: "https://images.unsplash.com/photo-1634360070362-012833441436?q=80&w=800&auto=format&fit=crop",
    tags: ["Green City", "Convention Center", "Ethnic Culture"]
  },
  {
    name: "Changsha",
    description: "The star city, famous for the monumental Young Mao Zedong statue on Orange Isle.",
    imageUrl: "https://images.unsplash.com/photo-1623163983449-1d65262032e6?q=80&w=800&auto=format&fit=crop", 
    tags: ["Mao Statue", "Spicy Food", "Orange Isle"]
  }
];

export const SERVICES: ServiceItem[] = [
  {
    title: "Visa Consultation",
    description: "Expert guidance on tourist (L), business (M), and transit visas to ensure a smooth entry into China.",
    icon: <Briefcase className="w-8 h-8 text-white" />
  },
  {
    title: "Hotel Booking",
    description: "From luxury 5-star hotels to authentic boutique guesthouses, we find the perfect stay for you.",
    icon: <Hotel className="w-8 h-8 text-white" />
  },
  {
    title: "Flight & Train Tickets",
    description: "Seamless booking for domestic flights and High-Speed Rail (Gaotie), connecting you to every corner.",
    icon: <Ticket className="w-8 h-8 text-white" />
  },
  {
    title: "Private Transport",
    description: "Hassle-free airport transfers and city chauffeurs with professional English-speaking drivers.",
    icon: <Car className="w-8 h-8 text-white" />
  },
  {
    title: "Local Tour Guides",
    description: "Friendly, knowledgeable local experts to bridge the language gap and share hidden stories.",
    icon: <Map className="w-8 h-8 text-white" />
  },
  {
    title: "SIM & Payments",
    description: "Full assistance with local SIM cards and setting up Alipay/WeChat Pay for a cashless experience.",
    icon: <Smartphone className="w-8 h-8 text-white" />
  },
  {
    title: "Culinary Adventures",
    description: "Explore the diverse flavors of China with guided food tours in gastronomic capitals.",
    icon: <Utensils className="w-8 h-8 text-white" />
  },
  {
    title: "Custom Itineraries",
    description: "Tailor-made travel plans designed specifically around your interests, pace, and budget.",
    icon: <Plane className="w-8 h-8 text-white" />
  }
];