

// "use client"

// import { Inter } from "next/font/google";
// import "./globals.css";

// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";
// import SessionWrapper from "../components/SessionWrapper";

// // ✅ Toastify
// import { ToastContainer, Bounce } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// const inter = Inter({ subsets: ["latin"] });

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <body className="bg-[#000000] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px] text-white">

//         <SessionWrapper>
//           <Navbar />

//           <div className="min-h-screen">
//             {children}
//           </div>

//           <Footer />

//           {/* ✅ GLOBAL TOAST */}
//           <ToastContainer
//             position="top-right"
//             autoClose={3000}
//             transition={Bounce}
//           />
//         </SessionWrapper>

//       </body>
//     </html>
//   );
// }

import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SessionWrapper from "../components/SessionWrapper";
import { ToastContainer, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Get me A Chai - Fund your projects with chai",
  description: "This website is a crowdfunding platform for creators.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* <body className={`${inter.className} bg-[#000000] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px] text-white`}> */}
      <body
    suppressHydrationWarning
    className={`${inter.className} bg-[#000000] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px] text-white`}
  >
        <SessionWrapper>
          <Navbar />
          <div className="min-h-screen">
            {children}
          </div>
          <Footer />
          <ToastContainer
            position="top-right"
            autoClose={3000}
            transition={Bounce}
          />
        </SessionWrapper>
      </body>
    </html>
  );
}
