import useWebsiteStore from "../../store/useWebsiteStore";

function FooterSettings({ activeTab }) {
  const {
    footerText,
    footerBgColor,

    setFooterText,
    setFooterBgColor,
  } = useWebsiteStore();

  return (
    <>
      {activeTab === "content" && (
        <>
          <label className="block mb-2 font-medium">
            Footer Text
          </label>

          <input
            className="border p-3 w-full"
            value={footerText}
            onChange={(e) =>
              setFooterText(
                e.target.value
              )
            }
          />
        </>
      )}

      {activeTab === "styles" && (
        <>
          <label className="block mb-2 font-medium">
            Footer Color
          </label>

          <input
            type="color"
            value={footerBgColor}
            onChange={(e) =>
              setFooterBgColor(
                e.target.value
              )
            }
          />
        </>
      )}
    </>
  );
}

export default FooterSettings;