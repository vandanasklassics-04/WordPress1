import useWebsiteStore from "../../store/useWebsiteStore";

function PricingSettings({ activeTab }) {

  const {
    pricingPlans,
    setPricingPlans,

    pricingBgColor,
    pricingCardColor,
    pricingTitleColor,

    setPricingBgColor,
    setPricingCardColor,
    setPricingTitleColor,
  } = useWebsiteStore();

  const updatePlan = (
    index,
    field,
    value
  ) => {

    const updated = [...pricingPlans];

    updated[index][field] = value;

    setPricingPlans(updated);
  };

  return (
    <>
      {activeTab === "content" && (
        <>
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className="mb-6 border-b pb-4"
            >
              <label className="block mb-2">
                Plan Name
              </label>

              <input
                className="border p-2 w-full mb-2"
                value={plan.name}
                onChange={(e) =>
                  updatePlan(
                    index,
                    "name",
                    e.target.value
                  )
                }
              />

              <label className="block mb-2">
                Price
              </label>

              <input
                className="border p-2 w-full mb-2"
                value={plan.price}
                onChange={(e) =>
                  updatePlan(
                    index,
                    "price",
                    e.target.value
                  )
                }
              />

              <label className="block mb-2">
                Description
              </label>

              <textarea
                className="border p-2 w-full"
                value={plan.description}
                onChange={(e) =>
                  updatePlan(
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
            <label className="block mb-2">
              Background Color
            </label>

            <input
              type="color"
              value={pricingBgColor}
              onChange={(e) =>
                setPricingBgColor(
                  e.target.value
                )
              }
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2">
              Title Color
            </label>

            <input
              type="color"
              value={pricingTitleColor}
              onChange={(e) =>
                setPricingTitleColor(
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
              value={pricingCardColor}
              onChange={(e) =>
                setPricingCardColor(
                  e.target.value
                )
              }
            />
          </div>
        </>
      )}
    </>
  );
}

export default PricingSettings;