import HeroSection from "./HeroSection";
import FeaturesSection from "./FeaturesSection";
import PricingSection from "./PricingSection";
import TestimonialsSection from "./TestimonialsSection";
import FAQSection from "./FAQSection";
import FooterSection from "./FooterSection";

import useWebsiteStore from "../store/useWebsiteStore";

function CenterCanvas() {
  const { device, sections } =
    useWebsiteStore();

  const getWidth = () => {
    switch (device) {
      case "desktop":
        return "1200px";

      case "tablet":
        return "768px";

      case "mobile":
        return "390px";

      default:
        return "1200px";
    }
  };

  const renderSection = (section) => {
    switch (section) {
      case "hero":
        return <HeroSection />;

      case "features":
        return <FeaturesSection />;

      case "pricing":
        return <PricingSection />;

      case "testimonials":
        return <TestimonialsSection />;

      case "faq":
        return <FAQSection />;

      case "footer":
        return <FooterSection />;

      default:
        return null;
    }
  };

  return (
    <div className="flex justify-center py-8 bg-gray-100 min-h-screen">
      <div
        className="bg-white rounded-3xl overflow-hidden shadow-2xl border"
        style={{
          width: getWidth(),
        }}
      >
        {sections.map((section) => (
          <div key={section}>
            {renderSection(section)}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CenterCanvas;