import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Service } from "@/types/Service";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

export default function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <Link
      href={service.href}
      className="block group focus:outline-none focus:ring-2 focus:ring-emerald-600 rounded-xl h-full"
      aria-label={`Learn more about ${service.title}`}
    >
      <Card className="h-full flex flex-col bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all hover:border-emerald-200">
        <CardHeader className="p-6 pb-0 flex flex-col items-center">
          <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
            <Icon
              className="w-6 h-6 text-emerald-600 group-hover:text-white"
              aria-hidden="true"
            />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 text-center">
            {service.title}
          </h3>
        </CardHeader>

        {/* This will expand and push footer down */}
        <CardContent className="flex-grow flex items-center justify-center">
          <p className="text-gray-600 text-center">{service.description}</p>
        </CardContent>

        <CardFooter className="p-6 pt-0 flex justify-center">
          <div className="flex items-center text-emerald-600 font-medium group-hover:text-emerald-700">
            Learn More
            <ChevronRight className="w-4 h-4 ml-1" aria-hidden="true" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
