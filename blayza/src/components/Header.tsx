import "../index.css";

function Header() {
  return (
    <header
      className="bg-gray-900 text-white p-6 shadow-md"
      style={{
        backgroundColor: "#111827",
        color: "white",
        padding: "1.5rem",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
      }}
    >
      <div
        className="container mx-auto flex justify-between items-center"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <a href="/" style={{ textDecoration: "none", color: "inherit" }}>
          <h1
            className="text-3xl font-bold tracking-tight"
            style={{
              fontSize: "1.875rem",
              fontWeight: "700",
              letterSpacing: "-0.025em",
            }}
          >
            BLAYZA
          </h1>
        </a>
        <nav>
          <ul
            className="flex space-x-6"
            style={{
              display: "flex",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            <li>
              <a
                href="/"
                className="hover:text-blue-400 transition-colors"
                style={{
                  color: "white",
                  textDecoration: "none",
                  transition: "color 0.2s ease",
                }}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#products"
                className="hover:text-blue-400 transition-colors"
                style={{
                  color: "white",
                  textDecoration: "none",
                  transition: "color 0.2s ease",
                }}
              >
                Products
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="hover:text-blue-400 transition-colors"
                style={{
                  color: "white",
                  textDecoration: "none",
                  transition: "color 0.2s ease",
                }}
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
