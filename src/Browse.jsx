import bg from "./assets/images/BG.png";
import PropTypes from "prop-types";

function Browse(props) {
  return (
    <div className="w-40 h-63 bg-white rounded-lg p-2    flex flex-col shrink-0 md:w-60 md:h-65 lg:w-95  lg:h-95">
      {props.isAvailable ? (
        <>
        
          <div className="flex flex-col justify-start">
            <img
              src={bg}
              alt="Apartment preview"
              className="w-full h-32 object-cover rounded-md md:h-40 lg:h-70"
            />
            <h1 className="font-semibold mt-2 text-sm line-clamp-2">
              {props.title}
            </h1>
            <h1 className="text-sm text-gray-600">
              {props.isAvailable ? "Available" : "Unavailable"}
            </h1>
          </div>

          <div className="flex flex-row justify-between items-center">
            <h2 className="font-bold">₱{props.price}</h2>
            <h3 className="text-yellow-500">{props.rating}</h3>
          </div>
        </>
      ) : (
        <h1 className="text-center text-gray-400 italic">Unavailable</h1>
      )}
    </div>
  );
}

Browse.propTypes = {
  title: PropTypes.string,
  price: PropTypes.number,
  rating: PropTypes.number,
  isAvailable: PropTypes.bool,
};

Browse.defaultProps = {
  isAvailable: false,
};

export default Browse;
