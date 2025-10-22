import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAuth, checkActionCode, applyActionCode } from "firebase/auth";
import bg from "./assets/images/BG1.png";
import lodgrIcon from "./assets/images/LODGR.png";

function EmailVerified() {
  const [status, setStatus] = useState("verifying"); // verifying | success | already | expired | invalid
  const auth = getAuth();

  useEffect(() => {
    const verifyEmail = async () => {
      const urlParams = new URLSearchParams(window.location.search);
      const oobCode = urlParams.get("oobCode");

      if (!oobCode) {
        setStatus("invalid");
        return;
      }

      try {
        // Step 1: Check if the code is valid
        await checkActionCode(auth, oobCode);

        // Step 2: Try applying it — this will fail if already used
        await applyActionCode(auth, oobCode);

        // Step 3: If successful, update state
        setStatus("success");
      } catch (error) {
        console.error("Verification error:", error.code, error.message);

        switch (error.code) {
          case "auth/invalid-action-code":
            // This happens if the code is already used or invalid
            setStatus("already");
            break;
          case "auth/expired-action-code":
            setStatus("expired");
            break;
          default:
            setStatus("invalid");
        }
      }
    };

    verifyEmail();
  }, [auth]);

  const baseButtonClass =
    "bg-[#767D60] hover:bg-[#5f664e] text-white font-semibold py-3 px-6 rounded-lg transition-all shadow-md w-full md:w-3/4 text-center block";

  const renderContent = () => {
    switch (status) {
      case "verifying":
        return (
          <div className="flex flex-col items-start w-full text-left">
            <div className="flex items-center gap-3 mb-4">
              <div className="animate-spin rounded-full h-6 w-6 border-2 border-[#767D60] border-t-transparent"></div>
              <h1 className="text-xl font-semibold text-gray-700">
                Verifying your email...
              </h1>
            </div>
            <p className="text-gray-600">
              Please wait a moment while we verify your account.
            </p>
          </div>
        );

      case "success":
        return (
          <div className="flex flex-col items-start w-full">
            <h1 className="text-3xl font-bold text-[#767D60] mb-4 text-left">
              Your Email Has Been Verified 🎉
            </h1>
            <p className="text-gray-600 mb-6 text-left">
              Thank you for verifying your email! You can now sign in and start
              exploring smart stays, experiences, and more.
            </p>
            <Link to="/signin" className={baseButtonClass}>
              Go to Login
            </Link>
          </div>
        );

      case "already":
        return (
          <div className="flex flex-col items-start w-full">
            <h1 className="text-3xl font-bold text-black mb-4 text-left">
              Your Account is Already Verified
            </h1>
            <p className="text-gray-600 mb-6 text-left">
              This verification link has already been used or expired. You can
              sign in directly using your account.
            </p>
            <Link to="/signin" className={baseButtonClass}>
              Go to Login
            </Link>
          </div>
        );

      case "expired":
        return (
          <div className="flex flex-col items-start w-full">
            <h1 className="text-3xl font-bold text-red-600 mb-4 text-left">
              Link Expired ❌
            </h1>
            <p className="text-gray-600 mb-6 text-left">
              This email verification link has expired. Please request a new
              verification email from your account.
            </p>
            <Link to="/signin" className={baseButtonClass}>
              Go to Login
            </Link>
          </div>
        );

      default:
        return (
          <div className="flex flex-col items-start w-full">
            <h1 className="text-3xl font-bold text-red-600 mb-4 text-left">
              Invalid Link ⚠️
            </h1>
            <p className="text-gray-600 mb-6 text-left">
              This verification link is not valid or has already been used.
              Please try again or request a new one.
            </p>
            <Link to="/signin" className={baseButtonClass}>
              Go to Login
            </Link>
          </div>
        );
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col justify-center items-center bg-cover bg-center text-gray-800"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="bg-white/90 shadow-2xl rounded-2xl p-10 max-w-md w-full">
        <div className="flex justify-start mb-6">
          <img src={lodgrIcon} alt="LODGR Logo" className="w-32 drop-shadow-md" />
        </div>
        {renderContent()}
      </div>
    </div>
  );
}

export default EmailVerified;
