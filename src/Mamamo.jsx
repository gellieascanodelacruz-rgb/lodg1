import Browse from "./Browse";

function Mamamo() {
  const sections = ["Popular Right Now!", "Featured Stays", "Recommended for You"];

  return (
    <div className="w-full space-y-12 mb-10 px-6 md:px-12 ">
      {sections.map((section, index) => (
        <div key={index} className="w-full max-w-7xl mx-auto h-60 md:h-70 lg:h-100">
          {/* Section Title */}
          <h1 className="font-bold text-lg mb-3 ml-2">{section}</h1>

        
          <div className="flex overflow-x-auto  scrollbar-hide snap-x snap-mandatory px-2">
            {[...Array(6)].map((_, i) => (
              <Browse 
                key={i}
                title="Apartment in Baliwag "
                price={90}
                rating="5.0"
                isAvailable={true}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Mamamo;
