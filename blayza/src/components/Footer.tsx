import "../index.css";

function Footer() {
  return (
    <footer
      id="contact"
      className="bg-gray-900 text-white py-8 mt-auto"
      style={{
        backgroundColor: "#111827",
        color: "white",
        padding: "2rem 0",
        marginTop: "auto",
      }}
    >
      <div
        className="container mx-auto px-6"
        style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem" }}
      >
        <div
          className="flex flex-col md:flex-row justify-between items-center"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1.5rem",
          }}
        >
          <div
            className="mb-6 md:mb-0"
            style={{ marginBottom: "1.5rem", textAlign: "center" }}
          >
            <h2
              className="text-2xl font-bold"
              style={{ fontSize: "1.5rem", fontWeight: "700" }}
            >
              BLAYZA
            </h2>
            <p
              className="text-gray-400 mt-2"
              style={{ color: "#9ca3af", marginTop: "0.5rem" }}
            >
              Official distributor of Zepter's Swiss products
            </p>
          </div>

          <div
            className="flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-8"
            style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
          >
            <div style={{ textAlign: "center" }}>
              <h3
                className="text-lg font-semibold mb-3"
                style={{
                  fontSize: "1.125rem",
                  fontWeight: "600",
                  marginBottom: "0.75rem",
                }}
              >
                Contact
              </h3>
              <p className="text-gray-400" style={{ color: "#9ca3af" }}>
                info@blayza.com
              </p>
              <p className="text-gray-400" style={{ color: "#9ca3af" }}>
                +998 77 737 27 44
              </p>
            </div>

            <div style={{ textAlign: "center", marginLeft: 0 }}>
              <h3
                className="text-lg font-semibold mb-3"
                style={{
                  fontSize: "1.125rem",
                  fontWeight: "600",
                  marginBottom: "0.75rem",
                }}
              >
                Locations
              </h3>
              <p className="text-gray-400" style={{ color: "#9ca3af" }}>
                "Central" business center, Осие 86A
              </p>
              <p className="text-gray-400" style={{ color: "#9ca3af" }}>
                Healhub, ул.Аккурган 43A
              </p>
            </div>
          </div>
        </div>

        <div
          className="border-t border-gray-800 mt-8 pt-8 text-center"
          style={{
            borderTop: "1px solid #1f2937",
            marginTop: "2rem",
            paddingTop: "2rem",
            textAlign: "center",
          }}
        >
          <p>&copy; 2023 BLAYZA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
