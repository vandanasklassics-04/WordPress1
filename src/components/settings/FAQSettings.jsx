import useWebsiteStore from "../../store/useWebsiteStore";

function FAQSettings({ activeTab }) {
  const {
    faqTitleColor,
    faqBgColor,
    faqCardColor,

    setFaqTitleColor,
    setFaqBgColor,
    setFaqCardColor,
  } = useWebsiteStore();

  return (
    <>
      {activeTab === "content" && (
        <>
          <p className="text-gray-500">
            FAQ content editor coming soon.
          </p>
        </>
      )}

      {activeTab === "styles" && (
        <>
          <div className="mb-4">
            <label className="block mb-2 font-medium">
              FAQ Title Color
            </label>

            <input
              type="color"
              value={faqTitleColor}
              onChange={(e) =>
                setFaqTitleColor(
                  e.target.value
                )
              }
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Background Color
            </label>

            <input
              type="color"
              value={faqBgColor}
              onChange={(e) =>
                setFaqBgColor(
                  e.target.value
                )
              }
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Card Color
            </label>

            <input
              type="color"
              value={faqCardColor}
              onChange={(e) =>
                setFaqCardColor(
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

export default FAQSettings;