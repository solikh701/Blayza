import Header from "../components/Header";
import Footer from "../components/Footer";
import therapyAirSmart from "../assets/therapy-air-smart.jpg";
import therapyAirIon from "../assets/therapy-air-ion.jpg";
import therapyAirSmartVideo from "../assets/therapy-air-smart.mp4";
import therapyAirIonVideo from "../assets/therapy-air-ion.mp4";
import { useState, useRef, useEffect } from "react";
import "../index.css";

function Home() {
  const [showSmartDetails, setShowSmartDetails] = useState(false);
  const [showIonDetails, setShowIonDetails] = useState(false);
  const [activeTab, setActiveTab] = useState("image");
  const [activeIonTab, setActiveIonTab] = useState("image");
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const ionVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (activeTab === "video" && videoRef.current) {
      videoRef.current
        .play()
        .catch((e) => console.log("Video play prevented:", e));
    } else if (activeTab === "image" && videoRef.current) {
      videoRef.current.pause();
    }
  }, [activeTab]);

  useEffect(() => {
    if (activeIonTab === "video" && ionVideoRef.current) {
      ionVideoRef.current
        .play()
        .catch((e) => console.log("Video play prevented:", e));
    } else if (activeIonTab === "image" && ionVideoRef.current) {
      ionVideoRef.current.pause();
    }
  }, [activeIonTab]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <div
        className="relative overflow-hidden"
        style={{ position: "relative", overflow: "hidden" }}
      >
        <div
          className="absolute inset-0 bg-gradient-to-r from-blue-600/90 to-indigo-800/90 z-10"
          style={{
            position: "absolute",
            inset: "0",
            background:
              "linear-gradient(to right, rgba(37, 99, 235, 0.9), rgba(67, 56, 202, 0.9))",
            zIndex: "10",
          }}
        ></div>

        <div
          className="absolute inset-0 w-full h-full"
          style={{
            position: "absolute",
            inset: "0",
            width: "100%",
            height: "100%",
          }}
        >
          <div
            className="w-full h-full bg-blue-900"
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: "#1e3a8a",
            }}
          >
            {/* Optional: Add a background video here if you have one */}
            <div
              className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-900/50"
              style={{
                position: "absolute",
                inset: "0",
                background:
                  "linear-gradient(to bottom, transparent, rgba(30, 58, 138, 0.5))",
              }}
            ></div>
          </div>
        </div>

        <div
          className="relative z-20 py-24"
          style={{ position: "relative", zIndex: "20", padding: "6rem 0" }}
        >
          <div
            className="container mx-auto px-6 text-center"
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              padding: "0 1.5rem",
              textAlign: "center",
            }}
          >
            <h1
              className="text-5xl font-bold mb-4 text-white animate-fade-in"
              style={{
                fontSize: "3rem",
                fontWeight: "700",
                marginBottom: "1rem",
                color: "white",
                animation: "fadeIn 0.8s ease-out forwards",
              }}
            >
              Breathe Pure, Live Better
            </h1>
            <p
              className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto animate-fade-in"
              style={{
                fontSize: "1.25rem",
                marginBottom: "2rem",
                color: "#dbeafe",
                maxWidth: "42rem",
                margin: "0 auto 2rem auto",
                animation: "fadeIn 0.8s ease-out forwards",
                animationDelay: "0.2s",
                opacity: "0",
              }}
            >
              Premium air purification solutions by Zepter for a healthier
              lifestyle and cleaner environment
            </p>
            <a
              href="#products"
              className="bg-white text-blue-800 px-8 py-3 rounded-lg font-semibold hover:bg-blue-100 transition-all duration-300 hover:shadow-lg animate-fade-in animate-glow"
              style={{
                backgroundColor: "white",
                color: "#1e40af",
                padding: "0.75rem 2rem",
                borderRadius: "0.5rem",
                fontWeight: "600",
                textDecoration: "none",
                display: "inline-block",
                transition: "all 0.3s ease",
                animation:
                  "fadeIn 0.8s ease-out forwards, glow 2s ease-in-out infinite",
                animationDelay: "0.4s",
                opacity: "0",
              }}
            >
              Explore Products
            </a>
          </div>
        </div>

        <div
          className="absolute bottom-0 left-0 w-full overflow-hidden"
          style={{
            position: "absolute",
            bottom: "0",
            left: "0",
            width: "100%",
            overflow: "hidden",
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="w-full h-16 text-white"
            style={{ width: "100%", height: "4rem", color: "white" }}
          >
            <path
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
              fill="currentColor"
            ></path>
          </svg>
        </div>
      </div>

      {/* Products Section */}
      <section
        id="products"
        className="py-16 bg-gray-50"
        style={{ padding: "4rem 0", backgroundColor: "#f9fafb" }}
      >
        <div className="container mx-auto px-6">
          <h2
            className="text-3xl font-bold text-center mb-12 animate-fade-in"
            style={{
              fontSize: "1.875rem",
              fontWeight: "700",
              textAlign: "center",
              marginBottom: "3rem",
              animation: "fadeIn 0.8s ease-out forwards",
            }}
          >
            Our Premium Air Purifiers
          </h2>

          <div className="max-w-5xl mx-auto">
            <ul
              className="space-y-12 list-none stagger-animate"
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "3rem",
              }}
            >
              {/* Therapy Air Smart */}
              <li
                className="bg-white rounded-xl shadow-lg overflow-hidden animate-fade-in hover:shadow-xl transition-all duration-300"
                style={{
                  backgroundColor: "white",
                  borderRadius: "0.75rem",
                  boxShadow:
                    "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                  overflow: "hidden",
                  transition: "all 0.3s ease",
                  animation: "fadeIn 0.8s ease-out forwards",
                  opacity: "0",
                }}
              >
                <div className="flex flex-col md:flex-row">
                  <div
                    className="md:w-2/5 p-6 flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50"
                    style={{
                      background:
                        "linear-gradient(to bottom right, #eff6ff, #eef2ff)",
                    }}
                  >
                    {/* Tabs for Image/Video */}
                    <div
                      className="flex mb-4 bg-white rounded-full p-1 shadow-md"
                      style={{
                        marginBottom: "1rem",
                        backgroundColor: "white",
                        borderRadius: "9999px",
                        padding: "0.25rem",
                        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                      }}
                    >
                      <button
                        onClick={() => setActiveTab("image")}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeTab === "image" ? "bg-blue-500 text-white" : "text-gray-500 hover:text-gray-700"}`}
                        style={{
                          padding: "0.5rem 1rem",
                          borderRadius: "9999px",
                          fontSize: "0.875rem",
                          fontWeight: "500",
                          transition: "all 0.3s ease",
                          backgroundColor:
                            activeTab === "image" ? "#3b82f6" : "transparent",
                          color: activeTab === "image" ? "white" : "#6b7280",
                        }}
                      >
                        Image
                      </button>
                      <button
                        onClick={() => setActiveTab("video")}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeTab === "video" ? "bg-blue-500 text-white" : "text-gray-500 hover:text-gray-700"}`}
                        style={{
                          padding: "0.5rem 1rem",
                          borderRadius: "9999px",
                          fontSize: "0.875rem",
                          fontWeight: "500",
                          transition: "all 0.3s ease",
                          backgroundColor:
                            activeTab === "video" ? "#3b82f6" : "transparent",
                          color: activeTab === "video" ? "white" : "#6b7280",
                        }}
                      >
                        Video
                      </button>
                    </div>

                    <div
                      className="relative w-full max-w-xs"
                      style={{ maxWidth: "20rem", width: "100%" }}
                    >
                      {/* Image Content */}
                      <div
                        className={`transition-all duration-500 ${activeTab === "image" ? "opacity-100 transform scale-100" : "opacity-0 absolute transform scale-95 pointer-events-none"}`}
                        style={{
                          transition: "all 0.5s ease",
                          opacity: activeTab === "image" ? "1" : "0",
                          transform:
                            activeTab === "image" ? "scale(1)" : "scale(0.95)",
                          position:
                            activeTab === "image" ? "relative" : "absolute",
                          pointerEvents:
                            activeTab === "image" ? "auto" : "none",
                        }}
                      >
                        <div
                          className="relative transform transition-transform duration-700 hover:scale-105 animate-float"
                          style={{
                            transition: "transform 0.7s ease",
                            animation: "float 6s ease-in-out infinite",
                          }}
                        >
                          <div
                            className="absolute inset-0 bg-gradient-to-t from-green-400 to-blue-500 rounded-full opacity-20 blur-xl animate-pulse"
                            style={{
                              animation:
                                "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                              borderRadius: "9999px",
                              opacity: "0.2",
                              filter: "blur(1rem)",
                              position: "absolute",
                              inset: "0",
                            }}
                          ></div>
                          <img
                            src={therapyAirSmart}
                            alt="Therapy Air Smart"
                            className="relative z-10 mx-auto rounded-lg shadow-lg"
                            style={{
                              position: "relative",
                              zIndex: "10",
                              margin: "0 auto",
                              borderRadius: "0.5rem",
                              boxShadow:
                                "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                            }}
                          />
                        </div>
                      </div>

                      {/* Video Content */}
                      <div
                        className={`transition-all duration-500 ${activeTab === "video" ? "opacity-100 transform scale-100" : "opacity-0 absolute transform scale-95 pointer-events-none"}`}
                        style={{
                          transition: "all 0.5s ease",
                          opacity: activeTab === "video" ? "1" : "0",
                          transform:
                            activeTab === "video" ? "scale(1)" : "scale(0.95)",
                          position:
                            activeTab === "video" ? "relative" : "absolute",
                          pointerEvents:
                            activeTab === "video" ? "auto" : "none",
                        }}
                      >
                        <div
                          className="relative rounded-lg overflow-hidden shadow-lg"
                          style={{
                            borderRadius: "0.5rem",
                            overflow: "hidden",
                            boxShadow:
                              "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                          }}
                        >
                          <video
                            ref={videoRef}
                            className="w-full h-auto"
                            controls
                            poster={therapyAirSmart}
                            style={{ width: "100%", height: "auto" }}
                          >
                            <source
                              src={therapyAirSmartVideo}
                              type="video/mp4"
                            />
                            Your browser does not support the video tag.
                          </video>
                          <div
                            className="absolute inset-0 bg-gradient-to-t from-blue-500/20 to-transparent pointer-events-none"
                            style={{
                              position: "absolute",
                              inset: "0",
                              background:
                                "linear-gradient(to top, rgba(59, 130, 246, 0.2), transparent)",
                              pointerEvents: "none",
                            }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="md:w-3/5 p-8">
                    <h3
                      className="text-2xl font-bold text-blue-800 mb-3"
                      style={{
                        fontSize: "1.5rem",
                        fontWeight: "700",
                        color: "#1e40af",
                        marginBottom: "0.75rem",
                      }}
                    >
                      Therapy Air Smart
                    </h3>

                    <p
                      className="text-gray-600 mb-4"
                      style={{ color: "#4b5563", marginBottom: "1rem" }}
                    >
                      A new generation air purifier that combines HEPA
                      technology with the power of negative ions and ultraviolet
                      radiation.
                    </p>

                    <button
                      onClick={() => setShowSmartDetails(!showSmartDetails)}
                      className="flex items-center text-blue-600 font-medium hover:text-blue-800 transition-colors"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        color: "#2563eb",
                        fontWeight: "500",
                        border: "none",
                        background: "none",
                        cursor: "pointer",
                        padding: "0.5rem 0",
                      }}
                    >
                      {showSmartDetails ? "Hide details" : "Show details"}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className={`h-5 w-5 ml-1 transition-transform duration-300 ${showSmartDetails ? "rotate-180" : ""}`}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        style={{
                          height: "1.25rem",
                          width: "1.25rem",
                          marginLeft: "0.25rem",
                          transition: "transform 0.3s ease",
                          transform: showSmartDetails
                            ? "rotate(180deg)"
                            : "rotate(0deg)",
                        }}
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>

                    <div
                      className={`mt-4 overflow-hidden transition-all duration-500 ease-in-out ${showSmartDetails ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"}`}
                      style={{
                        marginTop: "1rem",
                        overflow: "hidden",
                        transition: "all 0.5s ease-in-out",
                        maxHeight: showSmartDetails ? "1000px" : "0",
                        opacity: showSmartDetails ? "1" : "0",
                      }}
                    >
                      <p
                        className="text-gray-700 mb-4"
                        style={{ color: "#374151", marginBottom: "1rem" }}
                      >
                        🔹 Long-term exposure to polluted air has a harmful
                        effect on every organ and almost every cell in the human
                        body.
                      </p>
                      <p
                        className="text-gray-700 mb-4"
                        style={{ color: "#374151", marginBottom: "1rem" }}
                      >
                        This next-generation air purifier combines proven HEPA
                        technology with the power of negative ions and UV light
                        to remove 99.9% of harmful particulate matter,
                        pathogens, and other air pollutants 💨
                      </p>
                      <div
                        className="mt-4 p-4 bg-blue-50 rounded-lg"
                        style={{
                          marginTop: "1rem",
                          padding: "1rem",
                          backgroundColor: "#eff6ff",
                          borderRadius: "0.5rem",
                        }}
                      >
                        <p
                          className="font-medium text-blue-800 mb-2"
                          style={{
                            fontWeight: "500",
                            color: "#1e40af",
                            marginBottom: "0.5rem",
                          }}
                        >
                          To purchase:
                        </p>
                        <p
                          className="text-gray-700"
                          style={{ color: "#374151" }}
                        >
                          📍 "Central" business center, Osiyo 86A
                        </p>
                        <p
                          className="text-gray-700"
                          style={{ color: "#374151" }}
                        >
                          📍 Office Healhub at Akkurgan street 43A
                        </p>
                        <p
                          className="text-gray-700 mt-2"
                          style={{ color: "#374151", marginTop: "0.5rem" }}
                        >
                          Contact number: +998 77 737 27 44
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </li>

              {/* Therapy Air Ion */}
              <li
                className="bg-white rounded-xl shadow-lg overflow-hidden animate-fade-in hover:shadow-xl transition-all duration-300"
                style={{
                  backgroundColor: "white",
                  borderRadius: "0.75rem",
                  boxShadow:
                    "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                  overflow: "hidden",
                  transition: "all 0.3s ease",
                  animation: "fadeIn 0.8s ease-out forwards",
                  animationDelay: "0.2s",
                  opacity: "0",
                }}
              >
                <div className="flex flex-col md:flex-row">
                  <div
                    className="md:w-2/5 p-6 flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50"
                    style={{
                      background:
                        "linear-gradient(to bottom right, #eff6ff, #eef2ff)",
                    }}
                  >
                    {/* Tabs for Image/Video */}
                    <div
                      className="flex mb-4 bg-white rounded-full p-1 shadow-md"
                      style={{
                        marginBottom: "1rem",
                        backgroundColor: "white",
                        borderRadius: "9999px",
                        padding: "0.25rem",
                        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                      }}
                    >
                      <button
                        onClick={() => setActiveIonTab("image")}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeIonTab === "image" ? "bg-blue-500 text-white" : "text-gray-500 hover:text-gray-700"}`}
                        style={{
                          padding: "0.5rem 1rem",
                          borderRadius: "9999px",
                          fontSize: "0.875rem",
                          fontWeight: "500",
                          transition: "all 0.3s ease",
                          backgroundColor:
                            activeIonTab === "image"
                              ? "#3b82f6"
                              : "transparent",
                          color: activeIonTab === "image" ? "white" : "#6b7280",
                        }}
                      >
                        Image
                      </button>
                      <button
                        onClick={() => setActiveIonTab("video")}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeIonTab === "video" ? "bg-blue-500 text-white" : "text-gray-500 hover:text-gray-700"}`}
                        style={{
                          padding: "0.5rem 1rem",
                          borderRadius: "9999px",
                          fontSize: "0.875rem",
                          fontWeight: "500",
                          transition: "all 0.3s ease",
                          backgroundColor:
                            activeIonTab === "video"
                              ? "#3b82f6"
                              : "transparent",
                          color: activeIonTab === "video" ? "white" : "#6b7280",
                        }}
                      >
                        Video
                      </button>
                    </div>

                    <div
                      className="relative w-full max-w-xs"
                      style={{ maxWidth: "20rem", width: "100%" }}
                    >
                      {/* Image Content */}
                      <div
                        className={`transition-all duration-500 ${activeIonTab === "image" ? "opacity-100 transform scale-100" : "opacity-0 absolute transform scale-95 pointer-events-none"}`}
                        style={{
                          transition: "all 0.5s ease",
                          opacity: activeIonTab === "image" ? "1" : "0",
                          transform:
                            activeIonTab === "image"
                              ? "scale(1)"
                              : "scale(0.95)",
                          position:
                            activeIonTab === "image" ? "relative" : "absolute",
                          pointerEvents:
                            activeIonTab === "image" ? "auto" : "none",
                        }}
                      >
                        <div
                          className="relative transform transition-transform duration-700 hover:scale-105 animate-float"
                          style={{
                            transition: "transform 0.7s ease",
                            animation: "float 6s ease-in-out infinite",
                            animationDelay: "0.5s",
                          }}
                        >
                          <div
                            className="absolute inset-0 bg-gradient-to-t from-blue-400 to-indigo-500 rounded-full opacity-20 blur-xl animate-pulse"
                            style={{
                              animation:
                                "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                              borderRadius: "9999px",
                              opacity: "0.2",
                              filter: "blur(1rem)",
                              position: "absolute",
                              inset: "0",
                            }}
                          ></div>
                          <img
                            src={therapyAirIon}
                            alt="Therapy Air Ion"
                            className="relative z-10 mx-auto rounded-lg shadow-lg"
                            style={{
                              position: "relative",
                              zIndex: "10",
                              margin: "0 auto",
                              borderRadius: "0.5rem",
                              boxShadow:
                                "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                            }}
                          />
                        </div>
                      </div>

                      {/* Video Content */}
                      <div
                        className={`transition-all duration-500 ${activeIonTab === "video" ? "opacity-100 transform scale-100" : "opacity-0 absolute transform scale-95 pointer-events-none"}`}
                        style={{
                          transition: "all 0.5s ease",
                          opacity: activeIonTab === "video" ? "1" : "0",
                          transform:
                            activeIonTab === "video"
                              ? "scale(1)"
                              : "scale(0.95)",
                          position:
                            activeIonTab === "video" ? "relative" : "absolute",
                          pointerEvents:
                            activeIonTab === "video" ? "auto" : "none",
                        }}
                      >
                        <div
                          className="relative rounded-lg overflow-hidden shadow-lg"
                          style={{
                            borderRadius: "0.5rem",
                            overflow: "hidden",
                            boxShadow:
                              "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                          }}
                        >
                          <video
                            ref={ionVideoRef}
                            className="w-full h-auto"
                            controls
                            poster={therapyAirIon}
                            style={{ width: "100%", height: "auto" }}
                          >
                            <source src={therapyAirIonVideo} type="video/mp4" />
                            Your browser does not support the video tag.
                          </video>
                          <div
                            className="absolute inset-0 bg-gradient-to-t from-indigo-500/20 to-transparent pointer-events-none"
                            style={{
                              position: "absolute",
                              inset: "0",
                              background:
                                "linear-gradient(to top, rgba(99, 102, 241, 0.2), transparent)",
                              pointerEvents: "none",
                            }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="md:w-3/5 p-8">
                    <h3
                      className="text-2xl font-bold text-blue-800 mb-3"
                      style={{
                        fontSize: "1.5rem",
                        fontWeight: "700",
                        color: "#1e40af",
                        marginBottom: "0.75rem",
                      }}
                    >
                      Therapy Air Ion
                    </h3>

                    <p
                      className="text-gray-600 mb-4"
                      style={{ color: "#4b5563", marginBottom: "1rem" }}
                    >
                      An effective air ionizer that eliminates pollution and
                      creates a fresh atmosphere.
                    </p>

                    <button
                      onClick={() => setShowIonDetails(!showIonDetails)}
                      className="flex items-center text-blue-600 font-medium hover:text-blue-800 transition-colors"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        color: "#2563eb",
                        fontWeight: "500",
                        border: "none",
                        background: "none",
                        cursor: "pointer",
                        padding: "0.5rem 0",
                      }}
                    >
                      {showIonDetails ? "Hide details" : "Show details"}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className={`h-5 w-5 ml-1 transition-transform duration-300 ${showIonDetails ? "rotate-180" : ""}`}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        style={{
                          height: "1.25rem",
                          width: "1.25rem",
                          marginLeft: "0.25rem",
                          transition: "transform 0.3s ease",
                          transform: showIonDetails
                            ? "rotate(180deg)"
                            : "rotate(0deg)",
                        }}
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>

                    <div
                      className={`mt-4 overflow-hidden transition-all duration-500 ease-in-out ${showIonDetails ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"}`}
                      style={{
                        marginTop: "1rem",
                        overflow: "hidden",
                        transition: "all 0.5s ease-in-out",
                        maxHeight: showIonDetails ? "1000px" : "0",
                        opacity: showIonDetails ? "1" : "0",
                      }}
                    >
                      <p
                        className="text-gray-700 mb-4"
                        style={{ color: "#374151", marginBottom: "1rem" }}
                      >
                        The device produces negatively charged ions, which:
                      </p>
                      <ul
                        className="list-none space-y-2 mb-4 stagger-animate"
                        style={{ listStyle: "none", marginBottom: "1rem" }}
                      >
                        <li
                          className="flex items-start animate-fade-in"
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            animation: "fadeIn 0.5s ease-out forwards",
                            opacity: "0",
                          }}
                        >
                          <span
                            className="text-blue-500 mr-2"
                            style={{ color: "#3b82f6", marginRight: "0.5rem" }}
                          >
                            🔹
                          </span>
                          <span>improve blood circulation</span>
                        </li>
                        <li
                          className="flex items-start animate-fade-in"
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            animation: "fadeIn 0.5s ease-out forwards",
                            animationDelay: "0.1s",
                            opacity: "0",
                          }}
                        >
                          <span
                            className="text-blue-500 mr-2"
                            style={{ color: "#3b82f6", marginRight: "0.5rem" }}
                          >
                            🔹
                          </span>
                          <span>have a beneficial effect on metabolism</span>
                        </li>
                        <li
                          className="flex items-start animate-fade-in"
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            animation: "fadeIn 0.5s ease-out forwards",
                            animationDelay: "0.2s",
                            opacity: "0",
                          }}
                        >
                          <span
                            className="text-blue-500 mr-2"
                            style={{ color: "#3b82f6", marginRight: "0.5rem" }}
                          >
                            🔹
                          </span>
                          <span>prevent the occurrence of many diseases</span>
                        </li>
                        <li
                          className="flex items-start animate-fade-in"
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            animation: "fadeIn 0.5s ease-out forwards",
                            animationDelay: "0.3s",
                            opacity: "0",
                          }}
                        >
                          <span
                            className="text-blue-500 mr-2"
                            style={{ color: "#3b82f6", marginRight: "0.5rem" }}
                          >
                            🔹
                          </span>
                          <span>
                            relieve discomfort caused by allergies, asthma
                          </span>
                        </li>
                        <li
                          className="flex items-start animate-fade-in"
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            animation: "fadeIn 0.5s ease-out forwards",
                            animationDelay: "0.4s",
                            opacity: "0",
                          }}
                        >
                          <span
                            className="text-blue-500 mr-2"
                            style={{ color: "#3b82f6", marginRight: "0.5rem" }}
                          >
                            🔹
                          </span>
                          <span>speed up the healing process</span>
                        </li>
                      </ul>
                      <p
                        className="text-gray-700 mb-4"
                        style={{ color: "#374151", marginBottom: "1rem" }}
                      >
                        Live better, live longer with Therapy Air® ion 🌱
                      </p>
                      <div
                        className="mt-4 p-4 bg-blue-50 rounded-lg"
                        style={{
                          marginTop: "1rem",
                          padding: "1rem",
                          backgroundColor: "#eff6ff",
                          borderRadius: "0.5rem",
                        }}
                      >
                        <p
                          className="font-medium text-blue-800 mb-2"
                          style={{
                            fontWeight: "500",
                            color: "#1e40af",
                            marginBottom: "0.5rem",
                          }}
                        >
                          To purchase:
                        </p>
                        <p
                          className="text-gray-700"
                          style={{ color: "#374151" }}
                        >
                          📍 Office Healhub at Akkurgan street 43A
                        </p>
                        <p
                          className="text-gray-700 mt-2"
                          style={{ color: "#374151", marginTop: "0.5rem" }}
                        >
                          Contact number: +998 77 737 27 44
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section
        className="py-16 bg-white"
        style={{ padding: "4rem 0", backgroundColor: "white" }}
      >
        <div
          className="container mx-auto px-6 text-center"
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 1.5rem",
            textAlign: "center",
          }}
        >
          <h2
            className="text-3xl font-bold mb-10 animate-fade-in"
            style={{
              fontSize: "1.875rem",
              fontWeight: "700",
              marginBottom: "2.5rem",
              animation: "fadeIn 0.8s ease-out forwards",
            }}
          >
            Why Choose Our Air Purifiers?
          </h2>
          <div
            className="grid md:grid-cols-3 gap-8 stagger-animate"
            style={{
              display: "grid",
              gap: "2rem",
              gridTemplateColumns: "repeat(1, minmax(0, 1fr))",
            }}
          >
            <div
              className="p-6 bg-blue-50 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 animate-fade-in"
              style={{
                padding: "1.5rem",
                backgroundColor: "#eff6ff",
                borderRadius: "0.75rem",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                transition: "all 0.3s ease",
                animation: "fadeIn 0.8s ease-out forwards",
                animationDelay: "0.1s",
                opacity: "0",
              }}
            >
              <div
                className="text-blue-600 mb-4 animate-float"
                style={{
                  color: "#2563eb",
                  marginBottom: "1rem",
                  animation: "float 6s ease-in-out infinite",
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-12 w-12 mx-auto"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  style={{ height: "3rem", width: "3rem", margin: "0 auto" }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3
                className="text-xl font-semibold mb-2 text-blue-800"
                style={{
                  fontSize: "1.25rem",
                  fontWeight: "600",
                  marginBottom: "0.5rem",
                  color: "#1e40af",
                }}
              >
                Swiss Quality
              </h3>
              <p className="text-gray-600" style={{ color: "#4b5563" }}>
                Engineered with precision and built to last with premium
                materials.
              </p>
            </div>
            <div
              className="p-6 bg-blue-50 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 animate-fade-in"
              style={{
                padding: "1.5rem",
                backgroundColor: "#eff6ff",
                borderRadius: "0.75rem",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                transition: "all 0.3s ease",
                animation: "fadeIn 0.8s ease-out forwards",
                animationDelay: "0.2s",
                opacity: "0",
              }}
            >
              <div
                className="text-blue-600 mb-4 animate-float"
                style={{
                  color: "#2563eb",
                  marginBottom: "1rem",
                  animation: "float 6s ease-in-out infinite",
                  animationDelay: "1s",
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-12 w-12 mx-auto"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  style={{ height: "3rem", width: "3rem", margin: "0 auto" }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3
                className="text-xl font-semibold mb-2 text-blue-800"
                style={{
                  fontSize: "1.25rem",
                  fontWeight: "600",
                  marginBottom: "0.5rem",
                  color: "#1e40af",
                }}
              >
                Energy Efficient
              </h3>
              <p className="text-gray-600" style={{ color: "#4b5563" }}>
                Low power consumption with maximum air purification performance.
              </p>
            </div>
            <div
              className="p-6 bg-blue-50 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 animate-fade-in"
              style={{
                padding: "1.5rem",
                backgroundColor: "#eff6ff",
                borderRadius: "0.75rem",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                transition: "all 0.3s ease",
                animation: "fadeIn 0.8s ease-out forwards",
                animationDelay: "0.3s",
                opacity: "0",
              }}
            >
              <div
                className="text-blue-600 mb-4 animate-float"
                style={{
                  color: "#2563eb",
                  marginBottom: "1rem",
                  animation: "float 6s ease-in-out infinite",
                  animationDelay: "2s",
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-12 w-12 mx-auto"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  style={{ height: "3rem", width: "3rem", margin: "0 auto" }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3
                className="text-xl font-semibold mb-2 text-blue-800"
                style={{
                  fontSize: "1.25rem",
                  fontWeight: "600",
                  marginBottom: "0.5rem",
                  color: "#1e40af",
                }}
              >
                24/7 Operation
              </h3>
              <p className="text-gray-600" style={{ color: "#4b5563" }}>
                Designed for continuous use to keep your air clean around the
                clock.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Home;
