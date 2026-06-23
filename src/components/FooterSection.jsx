import useWebsiteStore from "../store/useWebsiteStore";

function FooterSection() {

  const {
    footerTitle,
    footerDescription,
    footerBgColor,
    footerTextColor,
  } = useWebsiteStore();

  return (
    <footer
      className="p-10 text-center"
      style={{
        backgroundColor: footerBgColor,
        color: footerTextColor,
      }}
    >
      <h2 className="text-2xl font-bold mb-4">
        {footerTitle}
      </h2>

      <p>
        {footerDescription}
      </p>
    </footer>
  );
}

export default FooterSection;