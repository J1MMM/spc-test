import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Building2,
  MapPin,
  Target,
  Eye,
  Award,
  Navigation,
  Mountain,
  BookOpen,
  Star,
} from "lucide-react";

import Section from "@/components/city-government/Section";
import SectionHeader from "@/components/city-government/SectionHeader";

type ServiceStandardProps = {
  number: number;
  text: string;
};

const ServiceStandard = ({ number, text }: ServiceStandardProps) => (
  <Card className="h-full hover:shadow-lg transition-all duration-300 group border-emerald-200/50">
    <CardContent className="p-6">
      <div className="flex items-start space-x-4">
        <div className="w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 group-hover:scale-110 transition-transform">
          {number}
        </div>
        <p className="text-gray-700 leading-relaxed">{text}</p>
      </div>
    </CardContent>
  </Card>
);

const NeighboringMunicipalities = () => {
  const municipalities = [
    { name: "Calauan, Laguna", distance: "9.5" },
    { name: "Alaminos, Laguna", distance: "10" },
    { name: "Nagcarlan, Laguna", distance: "14" },
    { name: "Rizal, Laguna", distance: "14" },
    { name: "Tiaong, Quezon", distance: "14" },
    { name: "Dolores, Quezon", distance: "14" },
    { name: "Lipa, Batangas", distance: "36" },
  ];

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white rounded-lg shadow-sm border border-gray-200">
        <thead>
          <tr className="bg-emerald-50">
            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 border-b">
              Name of Municipality
            </th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 border-b">
              Distance (km)
            </th>
          </tr>
        </thead>
        <tbody>
          {municipalities.map((municipality, index) => (
            <tr
              key={index}
              className={`${
                index % 2 === 0 ? "bg-gray-50" : "bg-white"
              } hover:bg-emerald-50 transition-colors`}
            >
              <td className="px-6 py-3 text-sm text-gray-800 border-b border-gray-100">
                {municipality.name}
              </td>
              <td className="px-6 py-3 text-sm text-gray-800 border-b border-gray-100 font-medium">
                {municipality.distance}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default function SanPabloCityInfoPage() {
  const serviceStandards = [
    "When we go to work, we will come in complete uniform and display our identification cards.",
    "We will greet our clients with a sincere smile.",
    "When you enter in our office premises, we will introduce ourselves to you so that you can address us back in an appropriate manner.",
    "We will attend our clients' inquiries within three (3) minutes.",
    "Appropriate action will immediately follow your queries and you will be referred accordingly.",
    "We will make you comfortable inside our facilities while you wait for your service request.",
    "Express/special lanes are provided for Senior Citizens, pregnant women and People with Disability.",
    "We will teach the clients, needed requirements that can expedite their service request.",
    "We will promptly return your denied request and explain to you the reason for such, which in turn will allow us to reprocess it.",
    "Our service stations will be properly labeled that will include our organizational chart and service flow chart.",
    "Directional signs will be displayed conspicuously as guide so that you can establish familiarity with our workplace.",
    "Information and complaint desk is at your service in strategic locations.",
    "An information and hotline service is available 24/7 for anyone who has queries.",
    "No noon-break policy is followed and we are to serve beyond office hours if needed.",
    "A satisfied client is our happiness in the government service.",
  ];

  const strategicDirections = [
    "Existing policies of the city/agency have to be reviewed and revisited by the implementing office.",
    "Implementation of recruitment, selection and promotion plan, along with the performance management plan, learning and development strategy and rewards and recognition policies have to be strictly observed by the city and to be upheld by the city's implementing officials/officers at all times.",
    "Monitor day-to-day activities of all employees.",
    "Public service has to be the top most priority of all employees.",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30">
      {/* Hero Section */}
      <section className="relative py-20 pt-40 px-4 bg-gradient-to-r from-emerald-600 to-emerald-800 text-white overflow-hidden">
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 bg-white/20 rounded-full text-sm font-medium mb-6">
            <Building2 className="w-4 h-4 mr-2" />
            City of Seven Lakes
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            San Pablo City
            <br />
            Information
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl mx-auto">
            Your comprehensive guide to San Pablo City - from our mission and vision
            to our rich history and commitment to excellent public service.
          </p>
        </div>
      </section>

      {/* Mission */}
      <Section className="-mt-8 relative z-10">
        <Card className="bg-white/80 backdrop-blur-sm border border-emerald-200/30 shadow-xl">
          <CardContent className="p-12">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-500/10 rounded-2xl mb-8">
                <Target className="w-10 h-10 text-emerald-600" />
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8">MISSION</h2>
              <p className="text-xl text-gray-700 leading-relaxed max-w-4xl mx-auto">
                TO LIFT UP THE QUALITY OF LIFE OF SAN PABLEÑOS THROUGH EFFECTIVE AND 
                EFFICIENT DELIVERY OF PUBLIC SERVICE IN PARTNERSHIP WITH THE PRIVATE SECTOR.
              </p>
            </div>
          </CardContent>
        </Card>
      </Section>

      {/* Vision */}
      <Section className="bg-white/50 backdrop-blur-sm">
        <Card className="bg-gradient-to-r from-emerald-600 to-emerald-800 text-white shadow-xl">
          <CardContent className="p-12">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-2xl mb-8">
                <Eye className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-4xl font-bold mb-8">VISION</h2>
              <p className="text-xl text-emerald-100 leading-relaxed max-w-4xl mx-auto">
                SAN PABLO, THE CITY OF SEVEN LAKES - PREMIER TOURIST DESTINATION, 
                LIGHT INDUSTRIAL AND EDUCATION HUB IN CALABARZON, COMMITTED TO 
                GOOD GOVERNANCE AND SUSTAINABLE DEVELOPMENT.
              </p>
            </div>
          </CardContent>
        </Card>
      </Section>

      {/* 15-Point Service Standards */}
      <Section>
        <SectionHeader
          title="Our 15-Point Service Standards for Clients"
          subtitle="Our commitment to excellence in public service delivery"
          icon={<Star />}
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceStandards.map((standard, index) => (
            <ServiceStandard
              key={index}
              number={index + 1}
              text={standard}
            />
          ))}
        </div>
      </Section>

      {/* Performance Appearance / Agency Mandate */}
      <Section className="bg-white/70 backdrop-blur-sm">
        <Card className="shadow-lg border-emerald-200/50">
          <CardContent className="p-10">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/10 rounded-2xl mb-6">
                <Award className="w-8 h-8 text-emerald-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">
                PERFORMANCE APPEARANCE / AGENCY MANDATE
              </h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed text-center max-w-5xl mx-auto">
              All employees both rank and file and personnel holding key positions in different 
              departments of the local government are mandated to deliver quality service through 
              the implementation of its programs to make them efficient and sustainable that have 
              been developed in partnership with the private sector.
            </p>
          </CardContent>
        </Card>
      </Section>

      {/* Strategic Directions */}
      <Section>
        <SectionHeader
          title="Strategic Directions"
          subtitle="These directions can be realized by strictly following:"
          icon={<Navigation />}
        />
        <div className="grid gap-6">
          {strategicDirections.map((direction, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300 border-emerald-200/50">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-gray-700 leading-relaxed text-lg">{direction}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* City Location */}
      <Section className="bg-gradient-to-r from-emerald-600 to-emerald-800 text-white">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-2xl mb-8">
            <MapPin className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl font-bold mb-6">CITY LOCATION</h2>
        </div>
        <Card className="bg-white/10 backdrop-blur-sm border border-white/20">
          <CardContent className="p-8">
            <p className="text-emerald-100 leading-relaxed text-lg">
              San Pablo City is located at the Southern tip of the Province of Laguna in the island of Luzon 
              at geographical coordinates, 14° 4&#39; north latitude and 121° 19&#39; east longitude. It is bounded by 
              6 municipalities and 1 city namely Calauan, Laguna in the northwest; Nagcarlan, Laguna in the northeast; 
              Alaminos, Laguna in the west; Rizal, Laguna in the east; Lipa City, Batangas in the southeastern tip; 
              and the municipalities of Tiaong and Dolores, Quezon in the south. All adjoining municipalities and city 
              have entry points making San Pablo accessible from virtually all directions.
            </p>
            <p className="text-emerald-100 leading-relaxed text-lg mt-4">
              Kilometerage distance from the National Capital Region is about 82 kilometers and located southwesterly of Manila.
            </p>
          </CardContent>
        </Card>
      </Section>

      {/* Distance Table */}
      <Section className="bg-white/70 backdrop-blur-sm">
        <SectionHeader
          title="Approximate Distance of Neighboring Municipalities"
          subtitle="Accessibility from all directions"
          icon={<MapPin />}
        />
        <NeighboringMunicipalities />
      </Section>

      {/* Geography and Topology */}
      <Section>
        <SectionHeader
          title="Geography and Topology"
          subtitle="The City of Seven Lakes"
          icon={<Mountain />}
        />
        <Card className="shadow-lg border-emerald-200/50">
          <CardContent className="p-8">
            <p className="text-gray-700 leading-relaxed text-lg mb-6">
              San Pablo City also known as the City of Seven Lakes is located at geographical coordinates 
              14°4&#39; north latitude and 121° east longitude. It is about 87 km south-southwest of the City of Manila 
              with Rizal Park as reference point. The City is the center of other progressive cities in Southern Luzon 
              as it belongs to a vital economic hub.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg mb-6">
              The City at 14° 15&#39; 20&quot; north latitude is bounded by the mountain ranges of Kaisungan and Calauan Hills 
              in the south; Mabilog in the northwest; San Cristobal and Banahaw Mountains in the east; and Susong-Dalaga, 
              Napayong and Masalukot Hills in the south to the southeast.
            </p>
            <div className="bg-emerald-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-emerald-800 mb-2">Total Land Area</h3>
              <p className="text-gray-700">
                The City of San Pablo has a total land area of <span className="font-semibold">19,899 hectares</span>, 
                77.16% of which is devoted to crop production.
              </p>
            </div>
          </CardContent>
        </Card>
      </Section>

      {/* History */}
      <Section className="bg-white/50 backdrop-blur-sm">
        <SectionHeader
          title="History of San Pablo City"
          subtitle="From Sampalok village to a chartered city"
          icon={<BookOpen />}
        />
        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="shadow-lg border-emerald-200/50">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-emerald-800 mb-4">Early History</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                The earliest historical record of the City of San Pablo dates back to pre-Spanish times when 
                four (4) big barrios bounded by Mt. Banahaw and Mt. Makiling composed Sampaloc. In 1521, 
                Sampaloc was changed to San Pablo De Los Montes, which became a parish in 1556 and then 
                a municipality in 1647.
              </p>
              <p className="text-gray-700 leading-relaxed">
                San Pablo was known as &quot;Sampalok village&quot; before the coming of the Spaniards, because of 
                the dominant tamarind trees in this area. It was a village of Bay, Laguna.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-emerald-200/50">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-emerald-800 mb-4">City Charter</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                In 1899, a Municipal Government was established with Inocente Martinez as Municipal President 
                in 1902 when the Civil Government was granted independence from the Province of Laguna. 
                On May 7, 1940, the charter bill sponsored by Congressman Tomas Dizon was approved.
              </p>
              <p className="text-gray-700 leading-relaxed">
                The bill became known as the City Charter of San Pablo or Commonwealth Act No. 520. 
                The City was inaugurated on March 30, 1941 with Dr. Potenciano Malvar as the appointed City Mayor.
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-8 bg-gradient-to-r from-emerald-600 to-emerald-800 text-white shadow-xl">
          <CardContent className="p-8">
            <h3 className="text-xl font-bold mb-4">Spanish Period</h3>
            <p className="text-emerald-100 leading-relaxed mb-4">
              In 1571, Spaniards came to the village of Sampalok under Capitan Juan de Salcedo. 
              It became a separate parish in July 8, 1586 with Augustinian Priest Father Mateo Mendoza 
              as prior of the convent.
            </p>
            <p className="text-emerald-100 leading-relaxed">
              It was in 1647 when Sampalok was separated from Bay as a municipality and was renamed 
              San Pablo de los Montes (St. Paul of the Mountains) in honor of its patron, St. Paul the First Hermit. 
              It was placed under the cabecera of Pagsanjan, with Bartolome Maghayin as first gobernadorcillo in 1648.
            </p>
          </CardContent>
        </Card>
      </Section>
    </div>
  );
}