import useWebsiteStore from "../store/useWebsiteStore";

function FeaturesSection() {

  const store = useWebsiteStore();

  console.log("FEATURES COMPONENT LOADED");

  const {
    features,
    featuresBgColor,
    featuresTitleColor,
    featureCardColor,
  } = store;

  return (
    <div
      className="min-h-screen p-10"
      style={{
        backgroundColor: featuresBgColor,
      }}
    >
      <h1
        className="text-4xl font-bold mb-8"
        style={{
          color: featuresTitleColor,
        }}
      >
        Features
      </h1>

      <div className="grid grid-cols-3 gap-6">

        {features.map((feature, index) => (
          <div
            key={index}
            className="p-6 border rounded-xl"
            style={{
              backgroundColor: featureCardColor,
            }}
          >
            <h3 className="text-xl font-semibold mb-2">
              {feature.title}
            </h3>

            <p className="text-gray-600">
              {feature.description}
            </p>
          </div>
        ))}

      </div>
    </div>
  );
}

export default FeaturesSection;