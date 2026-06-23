import useWebsiteStore from "../../store/useWebsiteStore";

function TestimonialsSettings({ activeTab }) {
  const {
    testimonialsBgColor,
    testimonialsCardColor,
    testimonialsTextColor,
    testimonialsTitleColor,

    setTestimonialsBgColor,
    setTestimonialsCardColor,
    setTestimonialsTextColor,
    setTestimonialsTitleColor,
  } = useWebsiteStore();

  return (
    <>
      {activeTab === "content" && (
        <p className="text-gray-500">
          Testimonials content editor coming soon.
        </p>
      )}

      {activeTab === "styles" && (
        <>
          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Background Color
            </label>

            <input
              type="color"
              value={testimonialsBgColor}
              onChange={(e) =>
                setTestimonialsBgColor(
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
              value={testimonialsCardColor}
              onChange={(e) =>
                setTestimonialsCardColor(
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
    value={testimonialsTitleColor}
    onChange={(e) =>
      setTestimonialsTitleColor(
        e.target.value
      )
    }
  />
</div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">
              Text Color
            </label>

            <input
              type="color"
              value={testimonialsTextColor}
              onChange={(e) =>
                setTestimonialsTextColor(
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

export default TestimonialsSettings;