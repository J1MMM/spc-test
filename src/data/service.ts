import {
  Building2,
  MapPin,
  Briefcase,
  Globe2,
  Plane,
  Users,
  Heart,
  Home,
  Smartphone,
  AlertTriangle,
  Rocket,
  LucideIcon
} from "lucide-react"

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const servicesData: Service[] = [
  {
    icon: Building2,
    title: "National Government Agencies",
    description: "Access services from various government departments"
  },
  {
    icon: MapPin,
    title: "Local Government Services",
    description: "Connect with your city or municipal services"
  },
  {
    icon: Briefcase,
    title: "Job Opportunities",
    description: "Browse government and public sector job openings"
  },
  {
    icon: Globe2,
    title: "Tourism Information",
    description: "Discover destinations and tourism services"
  },
  {
    icon: Plane,
    title: "Travel Services",
    description: "Apply for travel documents and clearances"
  },
  {
    icon: Users,
    title: "OFW Services",
    description: "Support and services for overseas Filipino workers"
  },
  {
    icon: Heart,
    title: "Health Services",
    description: "Access health programs and medical assistance"
  },
  {
    icon: Home,
    title: "Agriculture Services",
    description: "Support programs for farmers and fisherfolk"
  },
  {
    icon: Smartphone,
    title: "SIM Card Registration",
    description: "Register your mobile SIM card online"
  },
  {
    icon: AlertTriangle,
    title: "Report Issues",
    description: "File complaints and report government concerns"
  },
  {
    icon: Rocket,
    title: "Startup Registration",
    description: "Register your business and access startup support"
  }
];
