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
  LucideIcon,
  Receipt,
  FileText,
  IdCard,
} from "lucide-react";

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const servicesData: Service[] = [
  {
    icon: FileText,
    title: "Business Permit and License Application (BPLS)",
    description:
      "An electronic Business Permit and Licensing System that allows taxpayers to file and pay application...",
  },
  {
    icon: IdCard,
    title: "Local Civil Registry",
    description:
      'Apply online to get a copy of your Birth Certificate ("Local Civil Registry Copy")',
  },
  {
    icon: Receipt,
    title: "Community Tax Certificate CTC / CEDULA",
    description:
      "Allows individuals and corporations to apply and pay online to secure Community Tax Certificate (CEDULA).",
  },
];
