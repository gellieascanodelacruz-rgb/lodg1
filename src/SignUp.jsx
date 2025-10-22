import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import google from "./assets/images/googleIcon.png";
import bg from "./assets/images/BG1.png";
import lodgricon from "./assets/images/LODGR.png";
import lodgricon1 from "./assets/images/LODGR1.png";
import {
  getAuth,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut,
  updateProfile, // 🟢 ADDED
} from "firebase/auth";
import { app } from "./firebase";

function SignUp() {
  const [name, setName] = useState(""); // 🟢 ADDED
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [waitingForVerification, setWaitingForVerification] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const auth = getAuth(app);
  const provider = new GoogleAuthProvider();
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user && user.emailVerified) {
        navigate("/browsing");
      }
    });
    return () => unsubscribe();
  }, [auth, navigate]);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!name || !email || !password || !confirmPassword) { // 🟡 CHANGED
      setError("Please fill out all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // 🟢 Set the user's display name before sending the email
      await updateProfile(user, { displayName: name });

      // 🟢 Now send verification email (Firebase will replace %DISPLAY_NAME%)
      await sendEmailVerification(user);

      // 🟢 Optional: Sign out to force verification before login
      await signOut(auth);

      setMessage("Verification email sent! Please check your inbox.");
      setWaitingForVerification(true);
    } catch (err) {
      console.error("Sign-up error:", err.code, err.message);
      setError(err.message);
    }
  };

  const handleGoogleSignIn = async () => {
    setError("");
    setGoogleLoading(true);
    try {
      await signInWithPopup(auth, provider);
      navigate("/browsing");
    } catch (err) {
      console.error("Google sign-in error:", err.code, err.message);
      setError(err.message);
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div
      className="relative w-full min-h-screen bg-cover bg-center flex flex-col items-center justify-center p-0"
      style={{ backgroundImage: `url(${bg})` }}
    >
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-6 md:px-10 py-4 bg-white shadow-sm z-30 md:hidden">
        <img src={lodgricon} alt="LODGR logo" className="w-28 h-auto" />
        <Link
          to="/browsing"
          className="text-gray-700 font-semibold hover:text-[#767D60] transition"
        >
          Explore
        </Link>
      </nav>

      {/* Main Section */}
      <div className="flex flex-col md:flex-row items-center justify-center w-full px-6 md:px-10 lg:px-16 mt-24 md:mt-20 gap-8 md:gap-12 lg:gap-20 lg:mb-20">
        {/* Left Hero Section */}
        <div className="hidden md:flex flex-col text-white md:w-[40%] lg:w-[40%] space-y-6 lg:mb-20">
          <img src={lodgricon1} alt="" className="w-34 h-auto mb-4 lg:w-50" />
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Smart Stays For Every Travel
          </h1>
          <p className="text-lg md:text-xl lg:text-3xl tracking-wider">
            Your next great stay is just a few clicks away. Find unique lodgings
            and local experiences that feel like home.
          </p>
          <Link
            to="/browsing"
            className="animated-bg w-50 h-12 rounded-lg mt-2 flex justify-center items-center text-white"
          >
            Explore Homes
          </Link>
        </div>

        {/* Right Form Section */}
        <div className="relative z-20 bg-amber-50 rounded-xl shadow-2xl p-7 md:p-10 w-full md:w-[400px] lg:w-[450px] flex flex-col justify-around mb-10 md:mb-0">
          <h1 className="text-xl text-center font-bold mb-3">
            Create an Account
          </h1>
          <hr className="border-gray-300 mb-4" />

          {/* 🟢 Added Name Input */}
          <h4 className="font-semibold mb-2">Full Name</h4>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
            className="border border-gray-300 rounded-md h-10 px-3 mb-3 focus:outline-none focus:ring-2 focus:ring-[#767D60]"
          />

          <h4 className="font-semibold mb-2">Email</h4>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your Email"
            className="border border-gray-300 rounded-md h-10 px-3 mb-3 focus:outline-none focus:ring-2 focus:ring-[#767D60]"
          />

          <h4 className="font-semibold mb-2">Password</h4>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="border border-gray-300 rounded-md h-10 px-3 mb-3 focus:outline-none focus:ring-2 focus:ring-[#767D60]"
          />

          <h4 className="font-semibold mb-2">Confirm Password</h4>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm your password"
            className="border border-gray-300 rounded-md h-10 px-3 mb-4 focus:outline-none focus:ring-2 focus:ring-[#767D60]"
          />

          {error && <p className="text-red-600 text-sm mb-2">{error}</p>}
          {message && <p className="text-green-600 text-sm mb-2">{message}</p>}

          <p className="text-sm mb-5">
            For your security, we’ll send a verification link to your email
            address. Click the link in the email to confirm your account. If you
            don’t see the email, check your Spam or Junk folder.
          </p>

          <Link
            to="/signin"
            className="text-blue-600 underline text-sm mb-4 hover:text-blue-800"
          >
            Already have an account? Sign In
          </Link>

          <button
            onClick={handleSignUp}
            className="bg-[#767D60] text-white h-10 flex justify-center items-center rounded-md hover:bg-[#5f664e] transition disabled:bg-gray-400"
            disabled={waitingForVerification}
          >
            {waitingForVerification ? "Waiting for verification..." : "Continue"}
          </button>

          <div className="flex items-center my-5">
            <hr className="flex-grow border-gray-300" />
            <span className="px-3 text-gray-500 text-sm">or</span>
            <hr className="flex-grow border-gray-300" />
          </div>

          <button
            onClick={handleGoogleSignIn}
            className={`border border-gray-400 flex items-center justify-center h-10 rounded-md hover:bg-gray-100 transition ${
              googleLoading ? "opacity-50 cursor-not-allowed" : ""
            }`}
            disabled={googleLoading}
          >
            <img src={google} alt="google icon" className="w-5 h-5 mr-3" />
            {googleLoading ? "Signing Up..." : "Continue With Google"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
