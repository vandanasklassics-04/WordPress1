import useWebsiteStore from "../../store/useWebsiteStore";

function FeaturesSettings({ activeTab }) {
  console.log(useWebsiteStore.getState());

  const {
    features,
    setFeatures,

    featuresBgColor,
    featuresTitleColor,
    featureCardColor,

    setFeaturesBgColor,
    setFeaturesTitleColor,
    setFeatureCardColor,
  } = useWebsiteStore();

  const updateFeature = (
    index,
    field,
    value
  ) => {

    const updated = [...features];

    updated[index][field] = value;

    setFeatures(updated);
  };

  return (
    <>
      {activeTab === "content" && (
        <>
          {features.map((feature, index) => (
            <div
              key={index}
              className="mb-6 border-b pb-4"
            >
              <input
                className="border p-2 w-full mb-2"
                value={feature.title}
                onChange={(e) =>
                  updateFeature(
                    index,
                    "title",
                    e.target.value
                  )
                }
              />

              <textarea
                className="border p-2 w-full"
                value={feature.description}
                onChange={(e) =>
                  updateFeature(
                    index,
                    "description",
                    e.target.value
                  )
                }
              />
            </div>
          ))}
        </>
      )}

      {activeTab === "styles" && (
        <>
          <div className="mb-4">

            <label className="block mb-2 font-medium">
              Background Color
            </label>

            <input
              type="color"
              value={featuresBgColor}
              onChange={(e) =>
                setFeaturesBgColor(
                  e.target.value
                )
              }
            />

          </div>

          <div className="mb-4">

            <label className="block mb-2 font-medium">
              Title Color
            </label>

            <input
              type="color"
              value={featuresTitleColor}
              onChange={(e) =>
                setFeaturesTitleColor(
                  e.target.value
                )
              }
            />

          </div>
          <div className="mb-4">
  <label className="block mb-2">
    Card Color
  </label>

  <input
    type="color"
    value={featureCardColor}
    onChange={(e) =>
      setFeatureCardColor(e.target.value)
    }
  />
</div>
        </>
      )}
    </>
  );
}

export default FeaturesSettings;