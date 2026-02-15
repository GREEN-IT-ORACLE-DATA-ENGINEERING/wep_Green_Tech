/* ============================================
   ServiceCard Component
   Displays a single service with an icon, title,
   and description. Includes hover animation.
   Reusable on Services page and Home page.
   ============================================ */
import { ReactNode } from "react";

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export default function ServiceCard({
  icon,
  title,
  description,
}: ServiceCardProps) {
  return (
    <div className="bg-white rounded-xl p-8 shadow-md card-hover border border-gray-100 group">
      {/* Icon container with brand green background */}
      <div className="w-14 h-14 bg-[#00d596]/10 rounded-lg flex items-center justify-center mb-5 group-hover:bg-[#00d596]/20 transition-colors duration-300">
        <div className="text-[#00d596]">{icon}</div>
      </div>
      {/* Service title */}
      <h3 className="text-xl font-semibold text-[#004755] mb-3">{title}</h3>
      {/* Service description */}
      <p className="text-gray-600 leading-relaxed text-sm">{description}</p>
    </div>
  );
}
