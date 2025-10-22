import { useEffect, useState } from "react";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import NavigationBar from "./NavigationBar";
import Footer from "./Footer.jsx";
import Mamamo from "./Mamamo.jsx";
import { app } from "./firebase";

function Browsing() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const auth = getAuth(app);
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user && user.emailVerified) {
        setIsLoggedIn(true);
      } else {
        setIsLoggedIn(false);
      }
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="w-full min-h-screen flex flex-col items-center">
      <NavigationBar isLoggedIn={isLoggedIn} />
      <div className="flex flex-col items-center m-10 justify-center  w-full overflow-x-visible mt-50 md:mt-55 lg:mt-40">
        <Mamamo />
      </div>
      <Footer />
    </div>
  );
}

export default Browsing;
