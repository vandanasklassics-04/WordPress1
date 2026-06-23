import useWebsiteStore from "../store/useWebsiteStore";

function TestimonialsSection() {
  const {
    testimonials,
    testimonialsBgColor,
    testimonialsCardColor,
    testimonialsTitleColor,
    testimonialsTextColor,
  } = useWebsiteStore();

  return (
    <div
      className="min-h-screen p-10"
      style={{
        backgroundColor: testimonialsBgColor,
      }}
    >
      <h1
        className="text-4xl font-bold mb-8"
        style={{
          color: testimonialsTitleColor,
        }}
      >
        Testimonials
      </h1>

      <div className="grid grid-cols-3 gap-6">
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="border rounded-xl p-6"
            style={{
              backgroundColor:
                testimonialsCardColor,
              color:
                testimonialsTextColor,
            }}
          >
            <h3 className="font-semibold mb-2">
              {item.name}
            </h3>

            <p>{item.review}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TestimonialsSection;