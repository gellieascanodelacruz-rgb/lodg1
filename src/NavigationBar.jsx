import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import lodgricon from "./assets/images/LODGR.png";
import defaultAvatar from "./assets/images/LODGR1.png"; 
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import searchIcon from "./assets/images/searchicon.png";

function NavigationBar({ isLoggedIn }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userPhoto, setUserPhoto] = useState(""); // <-- Store user's photo URL
  const navigate = useNavigate();
  const auth = getAuth();

  // ✅ Track auth state to display the user's photo
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserPhoto(user.photoURL || ""); // Use Google or custom photoURL
      } else {
        setUserPhoto("");
      }
    });

    return () => unsubscribe();
  }, [auth]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      alert("Logged out successfully!");
      navigate("/signin");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <div className="flex items-center justify-between px-4 md:px-8 lg:px-12 py-4">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <Link to="/aboutLodgr">
            <img src={lodgricon} alt="LODGR logo" className="w-28 h-auto" />
          </Link>
        </div>

        {/* Search Bar (Desktop Only) */}
        <div className="hidden lg:flex items-center justify-between border border-gray-300 rounded-full shadow-sm px-5 py-2 w-[450px] hover:shadow-md transition-all duration-300">
          <span className="text-sm text-gray-700 cursor-pointer hover:text-black">
            Search
          </span>
          <div className="border-l border-gray-300 h-5 mx-2"></div>
          <span className="text-sm text-gray-700 cursor-pointer hover:text-black"></span>
          <div className="border-l border-gray-300 h-5 mx-2"></div>
          <span className="text-sm text-gray-700 cursor-pointer hover:text-black"></span>
        </div>

        {/* User Actions */}
        <div className="flex items-center gap-3 relative">
          {isLoggedIn ? (
            <>
              {/* ✅ Show user profile photo on large screens */}
              <div className="hidden lg:flex items-center gap-2">
                <img
                  src={userPhoto || defaultAvatar}
                  alt="User Avatar"
                  className="w-10 h-10 rounded-full border border-gray-300 object-cover cursor-pointer"
                />
              </div>

              <button className="hidden md:flex items-center border border-gray-300 rounded-full px-4 py-2 cursor-pointer hover:shadow-md transition">
                Switch to Hosting
              </button>

              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex items-center border border-gray-300 rounded-full px-4 py-2 cursor-pointer hover:shadow-md transition"
              >
                ☰
              </button>

              {menuOpen && (
                <div className="absolute right-0 top-12 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2 animate-fade-in">
                  <Link
                    to="/wishlist"
                    className="block px-5 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Wishlist
                  </Link>
                  <Link
                    to="/trips"
                    className="block px-5 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Trips
                  </Link>
                  <Link
                    to="/messages"
                    className="block px-5 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Messages
                  </Link>
                  <Link
                    to="/profile"
                    className="block px-5 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Profile
                  </Link>
                  <Link
                    to="/notifications"
                    className="block px-5 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Notifications
                  </Link>
                  <hr className="my-2 border-gray-200" />
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-5 py-2 text-sm text-red-600 hover:bg-gray-100"
                  >
                    Log Out
                  </button>
                </div>
              )}
            </>
          ) : (
            <>
              <Link
                to="/signup"
                className="text-sm font-semibold hover:text-emerald-700 transition"
              >
                Sign Up
              </Link>
              <Link
                to="/signin"
                className="text-sm font-semibold bg-emerald-700 text-white px-4 py-2 rounded-full hover:bg-emerald-800 transition"
              >
                Sign In
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Bottom Navigation (Desktop) */}
      <div className="hidden lg:flex justify-center gap-12 border-gray-200 py-3 text-gray-600 text-sm font-medium">
        <button className="flex flex-col items-center text-emerald-700 font-semibold">
          Homes
        </button>
        <button className="flex flex-col items-center hover:text-emerald-700">
          Experiences
        </button>
        <button className="flex flex-col items-center hover:text-emerald-700">
          Services
        </button>
      </div>

      {/* Mobile Search Bar */}
      <div className="flex lg:hidden flex-col w-full px-4 py-3 bg-white shadow-sm border-t">
        <button className="w-full flex items-center justify-between border border-gray-300 rounded-full px-4 py-2 shadow-sm">
          <span className="text-gray-700 text-sm">Start your search</span>
          <div className="bg-emerald-700 text-white p-2 rounded-full">
            <img src={searchIcon} alt="" className="w-4" />
          </div>
        </button>

        <div className="flex justify-around text-gray-700 text-sm mt-3">
          <button className="flex flex-col items-center text-emerald-700 font-semibold">
            Homes
          </button>
          <button className="flex flex-col items-center">
            Experiences
          </button>
          <button className="flex flex-col items-center">
            Services
          </button>
        </div>
      </div>
    </nav>
  );
}

NavigationBar.defaultProps = {
  isLoggedIn: false,
};

export default NavigationBar;
