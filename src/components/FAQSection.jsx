import useWebsiteStore from "../store/useWebsiteStore";

function FAQSection() {

  const {
    faqItems,
    faqBgColor,
    faqTitleColor,
    faqCardColor,
  } = useWebsiteStore();

  return (
    <div
      className="min-h-screen p-10"
      style={{
        backgroundColor: faqCardColor
      }}
    >
      <h1
        className="text-4xl font-bold mb-8"
        style={{
          color: faqTitleColor,
        }}
      >
        FAQ
      </h1>

      <div className="space-y-4">

        {faqItems.map((item, index) => (
          <div
            key={index}
            className="border rounded-xl p-6"
            style={{
              backgroundColor: faqCardColor,
            }}
          >
            <h3 className="font-semibold mb-2">
              {item.question}
            </h3>

            <p>{item.answer}</p>
          </div>
        ))}

      </div>
    </div>
  );
}

export default FAQSection;