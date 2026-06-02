import { Helmet } from "react-helmet-async";
import Logo from "/assets/images/whatsapp-logo.png"
import bannerbg from "/assets/images/quick/Adds-img2.png";
import { useState } from "react";

export default function Footer() {
  const [showMessage, setShowMessage] = useState(true);

  return (
    <>
      {/* Load Font Awesome only for this page */}
      <Helmet>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
      </Helmet>
      {/* <section>
      <div className="text-right flex justify-centre items-center  z-100">
         <a href="https://wa.me/919144262727">
          <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                  <i className="fa-brands fa-whatsapp text-green-500 text-4xl"></i>
                </button>
         </a>
      </div>
    </section> */}

      {/* <section>
        <a
          href="https://wa.me/919144262727"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-[9999]"
        >
          <div className="w-10 h-10  bg-white flex items-center justify-center shadow-xl">
            <i
              className="fa-brands fa-square-whatsapp text-6xl "
              style={{ color: "#2aa928" }}
            ></i>
          </div>
        </a>
      </section> */}
      {/* <section>
  <a
    href="https://wa.me/919144262727"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-[9999]"
  >
    <div className="flex flex-col items-center gap-1">
      Text label
      <span
  className="text-xs font-medium bg-white px-2 py-1 rounded shadow-md"
  style={{ boxShadow: "0 4px 6px rgba(34,197,94,0.6)" }}
>
  Chat with us
</span>


      WhatsApp icon
      <div className="w-10 h-10  bg-white flex items-center justify-center shadow-xl mt-2">
            <i
              className="fa-brands fa-square-whatsapp text-6xl "
              style={{ color: "#2aa928" }}
            ></i>
          </div>
    </div>
  </a>
</section> */}

      {/* <section>
  <div className="fixed bottom-24 right-6 z-[9999] flex items-center gap-2 rounded-full">
    Chat bubble
    <div className="flex items-center gap-3 border-2 border-green-500 rounded-full px-4 py-2 bg-white shadow-md shadow-green-500"
                style={{ boxShadow: "0 4px 6px rgba(34,197,94,0.6)" }}

>
      <span className="text-sm font-medium text-black"

      >
        Chat with us
      </span>

      Close button
      
    </div>
    <button className="w-5 h-5 flex items-center justify-center rounded-full bg-black text-white text-xs leading-none"
      >
        ✕
      </button>
  </div>

  WhatsApp icon
  <a
    href="https://wa.me/919144262727"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-[9999]"
  >
    <i
      className="fa-brands fa-square-whatsapp text-6xl"
      style={{ color: "#2aa928" }}
    ></i>
  </a>
</section> */}
      {showMessage && (
        <div className="fixed bottom-24 right-6 z-[9999] flex items-center gap-2">
          <div className="flex items-center gap-3 border-2 border-green-500 rounded-full px-4 py-2 bg-white shadow-md shadow-green-500"
            style={{ boxShadow: "0 4px 6px rgba(34,197,94,0.6)" }}   >
            <span className="text-sm font-medium text-black">
              Chat with us
            </span>

            {/* Close button */}

          </div>
          <button
            type="button"
            onClick={() => setShowMessage(false)}
            className="w-5 h-5 flex items-center justify-center rounded-full bg-black text-white text-xs leading-none cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* WhatsApp Icon */}
      <a
        href="https://wa.me/918920542248"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[9999]"
      >
        {/* <i
          className="fa-brands fa-square-whatsapp text-6xl"
          style={{ color: "#2aa928" }}
        ></i> */}
        <div className="w-10 h-10  bg-white flex items-center justify-center shadow-xl ">
          <i
            className="fa-brands fa-square-whatsapp text-6xl "
            style={{ color: "#2aa928" }}
          ></i>
        </div>
      </a>












      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 z-1">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Follow Us */}
            <div>
              <h3 className="text-white text-xl font-semibold mb-4">
                Follow Us
              </h3>
              <div className="flex items-center space-x-3">
                <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                  <i className="fa-brands fa-facebook text-blue-600 text-2xl"></i>
                </button>

                <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                  <i className="fa-brands fa-instagram text-pink-500 text-2xl"></i>
                </button>

                <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                  <i className="fa-brands fa-whatsapp text-green-500 text-2xl"></i>
                </button>

                <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                  <i className="fa-solid fa-envelope text-red-500 text-2xl"></i>
                </button>
              </div>
            </div>

            {/* Keep in touch */}
            <div>
              <h3 className="text-white text-xl font-semibold mb-4">
                Keep in touch
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="/ContactUS" className="hover:text-white">
                    Contact Us
                  </a>
                </li>
                {/* <li>
                  <a href="#" className="hover:text-white">
                    Bulk orders and B2B enquiries
                  </a>
                </li> */}
                <li>
                  <a href="/About" className="hover:text-white">
                    About Us
                  </a>
                </li>
                {/* <li>
                  <a href="#" className="hover:text-white">
                    FAQ's
                  </a>
                </li> */}
              </ul>
            </div>

            {/* Store Locations */}
            <div>
              <h3 className="text-white text-xl font-semibold mb-4">
                Also Visit Our Stores
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <i className="fa-solid fa-location-dot"></i>
                  <a href="#" className="hover:text-white ml-1">
                    25 B-1, Rehman Complex, Jamia Nagar,
Block C, Joga Bai Extension, Okhla,
New Delhi, Delhi-110025
                  </a>
                </li>
                {/* <li>
                  <i className="fa-solid fa-location-dot"></i>
                  <a href="#" className="hover:text-white ml-1">
                    Friends Colony, Delhi
                  </a>
                </li> */}
              </ul>
            </div>

            {/* About */}
            <div className="w-90">
              <h3 className="text-white text-xl font-semibold mb-4">
                Sunnate Ibrahim
              </h3>
              <p className="text-sm hover:text-white">
                Distance should never be a barrier to your devotion. Sunnate Ibrahim provides a credible, Shariah-aligned way to perform your religious duties at the touch of a button. We handle the execution with care and transparency, offering you peace of mind at an honest price.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Copyright */}
      <div className="bg-gray-800 py-4 border-t border-gray-700">
        <div className="container flex items-center justify-between">
          <p className="text-white">&copy; JTS - All Right Reserved</p>
          <div>
            <img
              src="assets/images/methods.png"
              alt="methods"
              className="h-5"
            />
          </div>
        </div>
      </div>
    </>
  );
}

// export default Footer;
