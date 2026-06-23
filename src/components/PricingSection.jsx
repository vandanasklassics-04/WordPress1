import useWebsiteStore from "../store/useWebsiteStore";

function PricingSection() {

  const {
    pricingPlans,
    pricingBgColor,
    pricingCardColor,
    pricingTitleColor,
  } = useWebsiteStore();

  return (
    <div
      className="min-h-screen p-10"
      style={{
        backgroundColor: pricingBgColor,
      }}
    >
      <h1
        className="text-4xl font-bold mb-8"
        style={{
          color: pricingTitleColor,
        }}
      >
        Pricing
      </h1>

      <div className="grid grid-cols-3 gap-6">

        {pricingPlans.map((plan, index) => (
          <div
            key={index}
            className="border rounded-xl p-6"
            style={{
              backgroundColor: pricingCardColor,
            }}
          >
            <h3 className="text-xl font-semibold mb-2">
              {plan.name}
            </h3>

            <h2 className="text-3xl font-bold mb-2">
              {plan.price}
            </h2>

            <p className="text-gray-600">
              {plan.description}
            </p>
          </div>
        ))}

      </div>
    </div>
  );
}

export default PricingSection;