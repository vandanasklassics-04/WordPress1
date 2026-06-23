import { create } from "zustand";
import { persist } from "zustand/middleware";

const useWebsiteStore = create(
  persist(
    (set) => ({

      // HERO CONTENT
      heroTitle: "Build Stunning Websites Visually",

      heroSubtitle:
        "Create modern websites with drag-and-drop editing, beautiful sections, animations, and powerful design tools.",

      buttonText: "Get Started",

      heroImage:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",

      textColor: "#ffffff",

      fontSize: 64,

      alignment: "left",

      overlayOpacity: 50,
      features: [
  {
    title: "Fast Performance",
    description: "Lightning fast website loading."
  },
  {
    title: "Responsive Design",
    description: "Looks great on all devices."
  },
  {
    title: "Easy Customization",
    description: "Edit content visually."
  }

],
  featuresBgColor: "#ffffff",
featuresTitleColor: "#000000",
featureCardColor: "#ffffff",

pricingPlans: [
  {
    name: "Starter",
    price: "$9",
    description: "Perfect for beginners",
  },
  {
    name: "Pro",
    price: "$29",
    description: "For growing businesses",
  },
  {
    name: "Enterprise",
    price: "$99",
    description: "For large teams",
  },
],

pricingBgColor: "#ffffff",
pricingCardColor: "#f8fafc",
pricingTitleColor: "#000000",


      // BUILDER STATE
      projectName: "My SaaS Platform",

      device: "mobile",

      activeSection: "hero",

      sections: [
        "hero",
        "features",
        "pricing",
        "testimonials",
        "faq",
        "footer",
      ],
testimonials: [
  {
    name: "John Doe",
    review: "This builder saved us weeks of work.",
  },
  {
    name: "Sarah Smith",
    review: "Very easy to use and customize.",
  },
  {
    name: "Michael Brown",
    review: "The best no-code builder I've used.",
  },
],

testimonialsBgColor: "#ffffff",
testimonialsCardColor: "#f8fafc",
testimonialsTitleColor: "#000000",
testimonialsTextColor: "#000000",
faqItems: [
  {
    question: "How does this work?",
    answer: "You can build websites visually."
  },
  {
    question: "Can I customize sections?",
    answer: "Yes, everything is editable."
  },
  {
    question: "Can I publish my site?",
    answer: "Yes, publishing support is coming."
  }
],

faqBgColor: "#ffffff",
faqTitleColor: "#000000",
faqCardColor: "#f8fafc",
footerTitle: "My SaaS Platform",

footerDescription:
  "Build beautiful websites with ease.",

footerBgColor: "#111827",

footerTextColor: "#ffffff",
footerText: "© 2025 My Company",

      // HERO SETTERS
      setHeroTitle: (title) =>
        set({ heroTitle: title }),

      setHeroSubtitle: (subtitle) =>
        set({ heroSubtitle: subtitle }),

      setButtonText: (text) =>
        set({ buttonText: text }),

      setHeroImage: (image) =>
        set({ heroImage: image }),

      setTextColor: (color) =>
        set({ textColor: color }),

      setFontSize: (size) =>
        set({ fontSize: size }),

      setAlignment: (alignment) =>
        set({ alignment }),

      setOverlayOpacity: (value) =>
        set({ overlayOpacity: value }),

      // BUILDER SETTERS
      setProjectName: (name) =>
        set({ projectName: name }),

      setDevice: (device) =>
        set({ device }),

      setActiveSection: (section) =>
        set({ activeSection: section }),

      setSections: (sections) =>
        set({ sections }),
      setFeatures: (features) =>
  set({ features }),
      setFeaturesBgColor: (color) =>
  set({ featuresBgColor: color }),

setFeaturesTitleColor: (color) =>
  set({ featuresTitleColor: color }),
setFeatureCardColor: (color) =>
  set({ featureCardColor: color }),
setPricingPlans: (plans) =>
  set({ pricingPlans: plans }),

setPricingBgColor: (color) =>
  set({ pricingBgColor: color }),

setPricingCardColor: (color) =>
  set({ pricingCardColor: color }),

setPricingTitleColor: (color) =>
  set({ pricingTitleColor: color }),
setTestimonials: (testimonials) =>
  set({ testimonials }),

setTestimonialsBgColor: (color) =>
  set({ testimonialsBgColor: color }),

setTestimonialsCardColor: (color) =>
  set({ testimonialsCardColor: color }),

setTestimonialsTitleColor: (color) =>
  set({ testimonialsTitleColor: color }),
setTestimonialsTextColor: (color) =>
  set({ testimonialsTextColor: color }),
setFaqItems: (faqItems) =>
  set({ faqItems }),

setFaqBgColor: (color) =>
  set({ faqBgColor: color }),

setFaqTitleColor: (color) =>
  set({ faqTitleColor: color }),

setFaqCardColor: (color) =>
  set({ faqCardColor: color }),
setFooterTitle: (title) =>
  set({ footerTitle: title }),

setFooterDescription: (description) =>
  set({ footerDescription: description }),

setFooterBgColor: (color) =>
  set({ footerBgColor: color }),

setFooterTextColor: (color) =>
  set({ footerTextColor: color }),
setFooterText: (text) =>
  set({ footerText: text }),


    }),
    {
      name: "website-builder-storage",
    }
  )
);

export default useWebsiteStore;