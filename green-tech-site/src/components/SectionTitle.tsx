/* ============================================
   SectionTitle Component
   Reusable section header with subtitle.
   Used across multiple pages for consistent styling.
   ============================================ */

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  light?: boolean; /* Use light colors when on dark background */
}

export default function SectionTitle({
  title,
  subtitle,
  light = false,
}: SectionTitleProps) {
  return (
    <div className="text-center mb-12">
      {/* Section heading with brand styling */}
      <h2
        className={`text-3xl md:text-4xl font-bold mb-4 ${
          light ? "text-white" : "text-[#004755]"
        }`}
      >
        {title}
      </h2>
      {/* Decorative green underline */}
      <div className="w-20 h-1 bg-[#00d596] mx-auto mb-4 rounded-full"></div>
      {/* Optional subtitle text */}
      {subtitle && (
        <p
          className={`max-w-2xl mx-auto text-lg ${
            light ? "text-gray-300" : "text-gray-600"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
