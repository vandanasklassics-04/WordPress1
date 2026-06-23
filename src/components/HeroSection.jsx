import useWebsiteStore from "../store/useWebsiteStore";

function HeroSection() {

  const {
  heroTitle,
  heroSubtitle,
  buttonText,
  textColor,
  fontSize,
  heroImage,
  overlayOpacity,
  alignment,
} = useWebsiteStore();
console.log("heroImage =", heroImage);
 return (
  <div
    className="relative min-h-screen flex items-center"
    style={{
      backgroundImage: `url(${heroImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  >
    <div
  className="absolute inset-0 bg-black"
  style={{
    opacity: overlayOpacity / 100,
  }}
></div>

    <div
  className="relative z-10 px-8"
  style={{
    textAlign: alignment,
  }}
>

      <h1
        className="font-bold mb-6"
        style={{
          color: textColor,
          fontSize: `${fontSize}px`,
        }}
      >
        {heroTitle}
      </h1>

      <p className="text-xl text-gray-200 mb-8 max-w-md">
        {heroSubtitle}
      </p>

      <button className="bg-white text-black px-6 py-3 rounded-xl font-semibold">
        {buttonText}
      </button>

    </div>
  </div>
);
}

export default HeroSection;