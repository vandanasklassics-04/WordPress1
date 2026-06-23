import useWebsiteStore from "../../store/useWebsiteStore";

function HeroSettings({ activeTab }) {
  const {
    heroTitle,
    heroSubtitle,
    buttonText,
    textColor,
    fontSize,
    overlayOpacity,
    alignment,
    heroImage,

    setHeroTitle,
    setHeroSubtitle,
    setButtonText,
    setTextColor,
    setFontSize,
    setOverlayOpacity,
    setAlignment,
    setHeroImage,
  } = useWebsiteStore();

  return (
    <>
      {activeTab === "content" && (
        <>
          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Hero Title
            </label>

            <input
              className="border p-3 w-full rounded"
              value={heroTitle}
              onChange={(e) =>
                setHeroTitle(e.target.value)
              }
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Subtitle
            </label>

            <input
              className="border p-3 w-full rounded"
              value={heroSubtitle}
              onChange={(e) =>
                setHeroSubtitle(e.target.value)
              }
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Button Text
            </label>

            <input
              className="border p-3 w-full rounded"
              value={buttonText}
              onChange={(e) =>
                setButtonText(e.target.value)
              }
            />
          </div>
        </>
      )}

      {activeTab === "styles" && (
        <>
          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Text Color
            </label>

            <input
              type="color"
              value={textColor}
              onChange={(e) =>
                setTextColor(e.target.value)
              }
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Font Size
            </label>

            <input
              type="number"
              className="border p-2 w-full rounded"
              value={fontSize}
              onChange={(e) =>
                setFontSize(Number(e.target.value))
              }
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Background Image
            </label>

            <input
              type="file"
              accept="image/*"
              className="border p-2 w-full rounded"
              onChange={(e) => {
                const file = e.target.files?.[0];

                if (!file) return;

                const imageUrl =
                  URL.createObjectURL(file);

                console.log(
                  "New Image:",
                  imageUrl
                );

                setHeroImage(imageUrl);
              }}
            />

            {heroImage && (
              <img
                src={heroImage}
                alt="Preview"
                className="mt-3 w-full h-28 object-cover rounded border"
              />
            )}
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Overlay Opacity
            </label>

            <input
              type="range"
              min="0"
              max="100"
              value={overlayOpacity}
              onChange={(e) =>
                setOverlayOpacity(
                  Number(e.target.value)
                )
              }
              className="w-full"
            />

            <p className="text-sm text-gray-500">
              {overlayOpacity}%
            </p>
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Alignment
            </label>

            <select
              className="border p-2 w-full rounded"
              value={alignment}
              onChange={(e) =>
                setAlignment(e.target.value)
              }
            >
              <option value="left">
                Left
              </option>

              <option value="center">
                Center
              </option>
            </select>
          </div>
        </>
      )}
    </>
  );
}

export default HeroSettings;