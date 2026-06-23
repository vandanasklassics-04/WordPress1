import React, { useRef, useEffect } from 'react';
import { 
  Check, 
  ArrowRight, 
  ChevronDown, 
  Activity, 
  Shield, 
  Zap, 
  Mail, 
  MapPin, 
  Phone,
  Star
} from 'lucide-react';

// Beautiful high-quality curated images for different visual subjects
const IMAGES = {
  tech: {
    hero: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    feature1: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=500&auto=format&fit=crop',
    feature2: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=500&auto=format&fit=crop',
    feature3: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=500&auto=format&fit=crop',
  },
  architecture: {
    hero: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop',
    feature1: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=500&auto=format&fit=crop',
    feature2: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=500&auto=format&fit=crop',
    feature3: 'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?q=80&w=500&auto=format&fit=crop',
  },
  lifestyle: {
    hero: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=800&auto=format&fit=crop',
    feature1: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=500&auto=format&fit=crop',
    feature2: 'https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?q=80&w=500&auto=format&fit=crop',
    feature3: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=500&auto=format&fit=crop',
  },
  abstract: {
    hero: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=800&auto=format&fit=crop',
    feature1: 'https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=500&auto=format&fit=crop',
    feature2: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=500&auto=format&fit=crop',
    feature3: 'https://images.unsplash.com/photo-1574169208507-84376144848b?q=80&w=500&auto=format&fit=crop',
  }
};

// Simple internal Accordion component for preview's FAQ
function PreviewFAQItem({ question, answer, styles, index, openIndex, setOpenIndex }) {
  const isOpen = openIndex === index;
  
  return (
    <div className={`p-4 rounded-lg transition-all ${styles.cardBg}`}>
      <button 
        onClick={() => setOpenIndex(isOpen ? -1 : index)}
        className="flex items-center justify-between w-full text-left font-semibold text-slate-800"
      >
        <span>{question}</span>
        <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div className={`mt-2 text-slate-500 overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}`}>
        <p className="text-xs leading-relaxed mt-1">{answer}</p>
      </div>
    </div>
  );
}

export default function LivePreview({ settings, activeSection, onSectionSelect }) {
  const [openFaqIndex, setOpenFaqIndex] = React.useState(0);
  
  // Create refs for sections to handle scrolling
  const sectionRefs = {
    hero: useRef(null),
    features: useRef(null),
    pricing: useRef(null),
    testimonials: useRef(null),
    faq: useRef(null),
    footer: useRef(null),
  };

  // Scroll to section when activeSection triggers
  useEffect(() => {
    if (activeSection && sectionRefs[activeSection]?.current) {
      sectionRefs[activeSection].current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
      // Flash a quick highlight
      const el = sectionRefs[activeSection].current;
      el.classList.add('ring-2', 'ring-offset-2', 'ring-accent-500');
      const timer = setTimeout(() => {
        el.classList.remove('ring-2', 'ring-offset-2', 'ring-accent-500');
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [activeSection]);

  // STYLING PRESET MAPS
  const fontFamilies = {
    sans: 'font-sans',
    serif: 'font-serif',
    mono: 'font-mono'
  };

  const fontSizes = {
    sm: 'text-sm',
    base: 'text-base',
    lg: 'text-lg'
  };

  const headingWeights = {
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
    black: 'font-black'
  };

  const accentStyles = {
    purple: {
      bg: 'bg-purple-600 hover:bg-purple-700 text-white',
      text: 'text-purple-600',
      border: 'border-purple-600 text-purple-600 hover:bg-purple-50',
      badge: 'bg-purple-50 text-purple-700 border-purple-100',
      focus: 'focus:ring-purple-500',
      icon: 'text-purple-600 bg-purple-50 border-purple-100',
    },
    blue: {
      bg: 'bg-blue-600 hover:bg-blue-700 text-white',
      text: 'text-blue-600',
      border: 'border-blue-600 text-blue-600 hover:bg-blue-50',
      badge: 'bg-blue-50 text-blue-700 border-blue-100',
      focus: 'focus:ring-blue-500',
      icon: 'text-blue-600 bg-blue-50 border-blue-100',
    },
    emerald: {
      bg: 'bg-emerald-600 hover:bg-emerald-700 text-white',
      text: 'text-emerald-600',
      border: 'border-emerald-600 text-emerald-600 hover:bg-emerald-50',
      badge: 'bg-emerald-50 text-emerald-700 border-emerald-100',
      focus: 'focus:ring-emerald-500',
      icon: 'text-emerald-600 bg-emerald-50 border-emerald-100',
    },
    rose: {
      bg: 'bg-rose-600 hover:bg-rose-700 text-white',
      text: 'text-rose-600',
      border: 'border-rose-600 text-rose-600 hover:bg-rose-50',
      badge: 'bg-rose-50 text-rose-700 border-rose-100',
      focus: 'focus:ring-rose-500',
      icon: 'text-rose-600 bg-rose-50 border-rose-100',
    },
    amber: {
      bg: 'bg-amber-500 hover:bg-amber-600 text-white',
      text: 'text-amber-600',
      border: 'border-amber-500 text-amber-600 hover:bg-amber-50',
      badge: 'bg-amber-50 text-amber-700 border-amber-100',
      focus: 'focus:ring-amber-500',
      icon: 'text-amber-600 bg-amber-50 border-amber-100',
    }
  };

  const themeTones = {
    light: {
      bodyBg: 'bg-white',
      cardBg: 'bg-slate-50/70 border border-slate-100',
      textPrimary: 'text-slate-900',
      textSecondary: 'text-slate-500',
      border: 'border-slate-100',
      lightText: 'text-slate-400'
    },
    warm: {
      bodyBg: 'bg-[#FAF6F0]',
      cardBg: 'bg-[#F4EFEA]/80 border border-[#E9DFD0]',
      textPrimary: 'text-[#2E251E]',
      textSecondary: 'text-[#6B5E55]',
      border: 'border-[#E9DFD0]',
      lightText: 'text-[#9A8C81]'
    },
    cool: {
      bodyBg: 'bg-slate-50',
      cardBg: 'bg-white border border-slate-200/60 shadow-sm',
      textPrimary: 'text-slate-900',
      textSecondary: 'text-slate-600',
      border: 'border-slate-200',
      lightText: 'text-slate-400'
    }
  };

  const paddingStyles = {
    compact: 'py-10 px-6 sm:px-10',
    standard: 'py-20 px-6 sm:px-12',
    spacious: 'py-32 px-6 sm:px-16'
  };

  const gapStyles = {
    compact: 'space-y-6',
    standard: 'space-y-12',
    relaxed: 'space-y-20'
  };

  const buttonShapes = {
    sharp: 'rounded-none',
    rounded: 'rounded-lg',
    pill: 'rounded-full'
  };

  // Compile CSS classes based on settings
  const compiledFontFamily = fontFamilies[settings.typography.fontFamily] || 'font-sans';
  const compiledFontSize = fontSizes[settings.typography.fontSize] || 'text-base';
  const compiledHeadingWeight = headingWeights[settings.typography.headingWeight] || 'font-bold';
  
  const currentAccent = accentStyles[settings.colors.accentColor] || accentStyles.purple;
  const currentTheme = themeTones[settings.colors.themeMode] || themeTones.light;
  
  const currentPadding = paddingStyles[settings.spacing.padding] || paddingStyles.standard;
  const currentGap = gapStyles[settings.spacing.gap] || gapStyles.standard;
  
  const currentButtonShape = buttonShapes[settings.buttons.shape] || buttonShapes.rounded;
  const currentButtonStyle = settings.buttons.style;

  const currentCategory = settings.images.category || 'tech';
  const currentImages = IMAGES[currentCategory];

  const aspectRatios = {
    square: 'aspect-square',
    video: 'aspect-video',
    wide: 'aspect-[21/9]'
  };
  const compiledAspectRatio = aspectRatios[settings.images.aspectRatio] || aspectRatios.video;

  // Helper function to build button class
  const getButtonClass = (type = 'primary') => {
    const base = 'inline-flex items-center justify-center font-semibold text-xs transition-all duration-200 shadow-sm ';
    const padding = 'px-4.5 py-2.5 ';
    
    if (type === 'primary') {
      if (currentButtonStyle === 'solid') {
        return `${base}${padding}${currentButtonShape} ${currentAccent.bg} hover:shadow-md hover:shadow-accent-500/10`;
      } else {
        return `${base}${padding}${currentButtonShape} border-2 ${currentAccent.border} ${currentAccent.text} hover:bg-slate-50`;
      }
    } else {
      // Secondary button always subtle outline or clean secondary look
      return `${base}${padding}${currentButtonShape} border border-slate-200 text-slate-700 bg-white hover:bg-slate-50 hover:text-slate-900`;
    }
  };

  const sectionContainerClass = (sectionId) => {
    const isActive = activeSection === sectionId;
    return `relative group transition-all duration-300 cursor-pointer border-2 ${
      isActive 
        ? 'border-accent-500 shadow-sm bg-accent-50/5' 
        : 'border-transparent hover:border-slate-300'
    }`;
  };

  const SectionLabel = ({ label }) => (
    <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 text-[10px] text-white font-bold py-1 px-2.5 rounded shadow-sm z-30 select-none pointer-events-none">
      {label}
    </div>
  );

  return (
    <div className={`w-full min-h-full transition-colors duration-300 ${compiledFontFamily} ${compiledFontSize} ${currentTheme.bodyBg} ${currentTheme.textSecondary} flex flex-col`}>
      
      {/* 1. HERO SECTION */}
      <div 
        ref={sectionRefs.hero}
        onClick={() => onSectionSelect('hero')}
        className={sectionContainerClass('hero')}
      >
        <SectionLabel label="Hero Section" />
        <section className={`${currentPadding} border-b ${currentTheme.border}`}>
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Left side text */}
            <div className="flex-1 space-y-4">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${currentAccent.badge}`}>
                New Release
              </span>
              <h1 className={`text-3xl sm:text-4xl ${compiledHeadingWeight} ${currentTheme.textPrimary} tracking-tight leading-tight`}>
                Empower Your Business With Next-Gen Digital Products
              </h1>
              <p className="text-sm leading-relaxed max-w-lg">
                Explore a comprehensive collection of modern assets, components, and tools tailored to elevate your web presence. Speed up your delivery with absolute precision.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <button className={getButtonClass('primary')}>
                  <span>Get Started Now</span>
                  <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                </button>
                <button className={getButtonClass('secondary')}>
                  <span>Learn More</span>
                </button>
              </div>
            </div>
            
            {/* Right side image */}
            <div className="flex-1 w-full">
              <div className={`overflow-hidden rounded-2xl shadow-md border ${currentTheme.border} ${compiledAspectRatio}`}>
                <img 
                  src={currentImages.hero} 
                  alt="Hero graphic" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 2. FEATURES SECTION */}
      <div 
        ref={sectionRefs.features}
        onClick={() => onSectionSelect('features')}
        className={sectionContainerClass('features')}
      >
        <SectionLabel label="Features Section" />
        <section className={`${currentPadding} border-b ${currentTheme.border}`}>
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Header */}
            <div className="text-center max-w-xl mx-auto space-y-2">
              <span className={`text-xs font-bold uppercase tracking-wider ${currentAccent.text}`}>
                Core Capabilities
              </span>
              <h2 className={`text-2xl ${compiledHeadingWeight} ${currentTheme.textPrimary}`}>
                Designed for ambitious creators and teams
              </h2>
              <p className="text-xs leading-relaxed">
                Streamline your development cycle, optimize asset deliveries, and collaborate securely.
              </p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              {[
                { 
                  icon: Zap, 
                  title: 'Lightning Performance', 
                  desc: 'Optimized build assets ensure blazing fast paint times and maximum visitor conversion.', 
                  img: currentImages.feature1 
                },
                { 
                  icon: Shield, 
                  title: 'Secure by Default', 
                  desc: 'All connections, content deliveries, and integrations adhere to gold-standard security standards.', 
                  img: currentImages.feature2 
                },
                { 
                  icon: Activity, 
                  title: 'Real-Time Insights', 
                  desc: 'Gain detailed behavioral analytics and engagement statistics in a gorgeous centralized deck.', 
                  img: currentImages.feature3 
                }
              ].map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <div key={idx} className={`p-4 rounded-xl flex flex-col gap-3.5 hover:shadow-md transition-all ${currentTheme.cardBg}`}>
                    <div className={`overflow-hidden rounded-lg ${currentTheme.border} aspect-video relative`}>
                      <img 
                        src={feat.img} 
                        alt={feat.title} 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2">
                        <div className={`p-1.5 rounded-lg border ${currentAccent.icon}`}>
                          <Icon className="h-3.5 w-3.5" />
                        </div>
                        <h3 className={`font-bold text-xs ${currentTheme.textPrimary}`}>
                          {feat.title}
                        </h3>
                      </div>
                      <p className="text-[11px] leading-relaxed text-slate-500">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* 3. PRICING SECTION */}
      <div 
        ref={sectionRefs.pricing}
        onClick={() => onSectionSelect('pricing')}
        className={sectionContainerClass('pricing')}
      >
        <SectionLabel label="Pricing Section" />
        <section className={`${currentPadding} border-b ${currentTheme.border}`}>
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Header */}
            <div className="text-center max-w-xl mx-auto space-y-2">
              <span className={`text-xs font-bold uppercase tracking-wider ${currentAccent.text}`}>
                Fair & Simple
              </span>
              <h2 className={`text-2xl ${compiledHeadingWeight} ${currentTheme.textPrimary}`}>
                Pricing plans that scale with you
              </h2>
              <p className="text-xs leading-relaxed">
                Choose the perfect package. Swap or cancel any time with a 100% money back guarantee.
              </p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 max-w-3xl mx-auto items-stretch">
              {[
                { 
                  name: 'Starter', 
                  price: '$12', 
                  desc: 'Essential tools for designers and single project builds.',
                  features: ['3 Active Projects', 'Basic SEO Presets', '10GB Content Delivery', 'Community Support'],
                  popular: false
                },
                { 
                  name: 'Pro Standard', 
                  price: '$29', 
                  desc: 'Perfect for professional teams, freelancers, and businesses.',
                  features: ['Unlimited Projects', 'Advanced SEO & Analytics', '100GB Content Delivery', 'Priority Support (24h)', 'Custom CSS Access'],
                  popular: true
                },
                { 
                  name: 'Enterprise', 
                  price: '$89', 
                  desc: 'Tailored architecture and support for large organizations.',
                  features: ['Dedicated Account Lead', 'Multi-tenant Permissions', 'SLA uptime guarantee', 'API & Webhooks Integration', 'Custom Security Audits'],
                  popular: false
                }
              ].map((tier, idx) => (
                <div 
                  key={idx} 
                  className={`p-6 rounded-2xl flex flex-col justify-between border relative transition-all ${
                    tier.popular 
                      ? 'border-accent-500 bg-white ring-2 ring-accent-100 scale-105 z-10 shadow-md shadow-accent-600/5' 
                      : `${currentTheme.cardBg}`
                  }`}
                >
                  {tier.popular && (
                    <span className={`absolute top-0 right-6 -translate-y-1/2 text-[9px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full ${currentAccent.bg}`}>
                      Most Popular
                    </span>
                  )}
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className={`font-bold text-sm ${currentTheme.textPrimary}`}>{tier.name}</h3>
                      <p className="text-[10px] text-slate-500 mt-1 leading-normal">{tier.desc}</p>
                    </div>
                    
                    <div className="flex items-baseline">
                      <span className={`text-2xl font-black ${currentTheme.textPrimary}`}>{tier.price}</span>
                      <span className="text-[10px] text-slate-400 font-medium ml-1">/mo</span>
                    </div>

                    <ul className="space-y-2 text-[11px] text-slate-500 border-t border-slate-100 pt-3">
                      {tier.features.map((feat, fidx) => (
                        <li key={fidx} className="flex items-start gap-2">
                          <Check className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${currentAccent.text}`} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button className={`w-full mt-6 ${getButtonClass(tier.popular ? 'primary' : 'secondary')}`}>
                    Choose Plan
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* 4. TESTIMONIALS SECTION */}
      <div 
        ref={sectionRefs.testimonials}
        onClick={() => onSectionSelect('testimonials')}
        className={sectionContainerClass('testimonials')}
      >
        <SectionLabel label="Testimonials Section" />
        <section className={`${currentPadding} border-b ${currentTheme.border}`}>
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Header */}
            <div className="text-center max-w-xl mx-auto space-y-2">
              <span className={`text-xs font-bold uppercase tracking-wider ${currentAccent.text}`}>
                Client Love
              </span>
              <h2 className={`text-2xl ${compiledHeadingWeight} ${currentTheme.textPrimary}`}>
                Trusted by thousands of professionals
              </h2>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {[
                {
                  quote: "Switching to this framework saved our engineering team over 25 hours per week. The UI controls and out-of-the-box asset integrations are second to none. Absolutely highly recommended!",
                  author: "Sarah Jenkins",
                  role: "Lead Tech Architect, Vellum Technologies",
                  avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
                },
                {
                  quote: "As a designer, I value pixel precision and consistent design scales above all. This dashboard makes implementing typography guidelines and color pallets exceptionally simple.",
                  author: "Alex Rivers",
                  role: "Creative Director, Studio Bloom",
                  avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
                }
              ].map((t, idx) => (
                <div key={idx} className={`p-5 rounded-2xl flex flex-col justify-between gap-4 border ${currentTheme.cardBg}`}>
                  <div className="space-y-2">
                    <div className="flex gap-0.5 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-current" />
                      ))}
                    </div>
                    <p className="text-xs leading-relaxed italic text-slate-600 font-medium">
                      "{t.quote}"
                    </p>
                  </div>

                  <div className="flex items-center gap-3 border-t border-slate-100/60 pt-3">
                    <img 
                      src={t.avatar} 
                      alt={t.author} 
                      className="w-8 h-8 rounded-full object-cover border border-slate-200" 
                    />
                    <div>
                      <h4 className={`font-bold text-[11px] ${currentTheme.textPrimary}`}>{t.author}</h4>
                      <p className="text-[10px] text-slate-400">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* 5. FAQ SECTION */}
      <div 
        ref={sectionRefs.faq}
        onClick={() => onSectionSelect('faq')}
        className={sectionContainerClass('faq')}
      >
        <SectionLabel label="FAQ Section" />
        <section className={`${currentPadding} border-b ${currentTheme.border}`}>
          <div className="max-w-2xl mx-auto space-y-8">
            {/* Header */}
            <div className="text-center space-y-2">
              <span className={`text-xs font-bold uppercase tracking-wider ${currentAccent.text}`}>
                Common Enquiries
              </span>
              <h2 className={`text-2xl ${compiledHeadingWeight} ${currentTheme.textPrimary}`}>
                Frequently Asked Questions
              </h2>
            </div>

            {/* Accordion List */}
            <div className="space-y-3 pt-2">
              {[
                {
                  q: "How does the custom color integration work?",
                  a: "Whenever you edit the theme palettes or accent colors globally, our framework converts those options into utility structures that immediately map to buttons, highlights, backgrounds, and badges seamlessly."
                },
                {
                  q: "Can I cancel my subscription at any time?",
                  a: "Yes! You can upgrade, downgrade, or cancel your current plan directly from your billing portal page. You will maintain access to your paid features until the end of your billing cycle."
                },
                {
                  q: "Do you offer developer integrations or API exports?",
                  a: "Absolutely. Our Pro and Enterprise packages enable direct export of styled React blocks, raw Tailwind setups, and integration APIs via custom webhooks."
                }
              ].map((faq, index) => (
                <PreviewFAQItem 
                  key={index}
                  question={faq.q}
                  answer={faq.a}
                  styles={currentTheme}
                  index={index}
                  openIndex={openFaqIndex}
                  setOpenIndex={setOpenFaqIndex}
                />
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* 6. FOOTER SECTION */}
      <div 
        ref={sectionRefs.footer}
        onClick={() => onSectionSelect('footer')}
        className={sectionContainerClass('footer')}
      >
        <SectionLabel label="Footer Section" />
        <footer className={`${currentPadding} bg-slate-900 text-slate-400 text-xs`}>
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-b border-slate-800 pb-8">
            <div className="space-y-3 max-w-sm">
              <div className="flex items-center gap-2 text-white">
                <div className={`h-8 w-8 rounded-lg ${currentAccent.bg} flex items-center justify-center`}>
                  <Check className="h-4.5 w-4.5 text-white" />
                </div>
                <span className="font-bold text-sm tracking-tight">FlexScaffold</span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-400">
                A premium design deck created to empower modern builders with robust, production-ready landing interfaces. Custom scales, sleek presets.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div className="space-y-2">
                <h4 className="font-bold text-[10px] text-white uppercase tracking-wider">Product</h4>
                <ul className="space-y-1.5 text-[11px]">
                  <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-[10px] text-white uppercase tracking-wider">Resources</h4>
                <ul className="space-y-1.5 text-[11px]">
                  <li><a href="#" className="hover:text-white transition-colors">Guides</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">API Docs</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 text-[11px]">
            <span>© {new Date().getFullYear()} FlexScaffold Inc. All rights reserved.</span>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors" title="Twitter / X">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" className="hover:text-white transition-colors" title="GitHub">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                </svg>
              </a>
              <a href="#" className="hover:text-white transition-colors" title="LinkedIn">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>
        </footer>
      </div>

    </div>
  );
}
