import { useState } from "react";
import useWebsiteStore from "../store/useWebsiteStore";

import HeroSettings from "./settings/HeroSettings";
import FeaturesSettings from "./settings/FeaturesSettings";
import PricingSettings from "./settings/PricingSettings";
import TestimonialsSettings from "./settings/TestimonialsSettings";
import FAQSettings from "./settings/FAQSettings";
import FooterSettings from "./settings/FooterSettings";

function RightSettingsPanel() {
  const [activeTab, setActiveTab] = useState("content");

  const { activeSection } = useWebsiteStore();

  const renderSettings = () => {
    switch (activeSection) {
      case "hero":
        return <HeroSettings activeTab={activeTab} />;

      case "features":
        return <FeaturesSettings activeTab={activeTab} />;

      case "pricing":
        return <PricingSettings activeTab={activeTab} />;

      case "testimonials":
        return (
          <TestimonialsSettings activeTab={activeTab} />
        );

      case "faq":
        return <FAQSettings activeTab={activeTab} />;

      case "footer":
        return <FooterSettings activeTab={activeTab} />;

      default:
        return <HeroSettings activeTab={activeTab} />;
    }
  };

  return (
    <div className="w-80 border-l bg-white p-6 overflow-y-auto">

      <h2 className="text-3xl font-bold mb-6 capitalize">
        Edit {activeSection}
      </h2>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">

        <button
          onClick={() => setActiveTab("content")}
          className={`flex-1 py-2 rounded-lg font-medium transition ${
            activeTab === "content"
              ? "bg-purple-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Content
        </button>

        <button
          onClick={() => setActiveTab("styles")}
          className={`flex-1 py-2 rounded-lg font-medium transition ${
            activeTab === "styles"
              ? "bg-purple-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Styles
        </button>

      </div>

      {/* Settings Component */}
      {renderSettings()}

    </div>
  );
}

export default RightSettingsPanel;