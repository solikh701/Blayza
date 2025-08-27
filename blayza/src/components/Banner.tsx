import "../index.css";

function Banner() {
  return (
    <div className="relative bg-gradient-to-r from-blue-600 to-indigo-800 text-white py-16 text-center">
      <div className="container mx-auto px-6">
        <h1 className="text-5xl font-bold mb-4">Breathe Clean Air</h1>
        <p className="text-xl max-w-2xl mx-auto">
          Experience the difference with our advanced air purification
          technology. Cleaner air for a healthier life.
        </p>
      </div>
    </div>
  );
}

export default Banner;
