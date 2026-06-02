import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import bannerbg from "/assets/images/quick/Adds-img2.png";
import { useNavigate } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    subject: "",
    message: "",
  });

  const navigation = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true); // Show loader

    // emailjs
    //   .send("service_otz30oj", "template_fumk9te", formData, {
    //     publicKey: "wmQGkalp0Iz2du1Og",
    //   })
    emailjs
      .send(
        "service_yj6o0f1",
        "template_xzlw3wb",
        {
          name: formData.name,
          email: formData.email,
          mobile: formData.mobile,
          subject: formData.subject,
          message: formData.message,
        },
        {
          publicKey: "QK37d7TWxJs7X3J5x",
        }
      )
      .then(
        () => {
          Swal.fire({
            title: "Thank you!",
            text: "Your form has been submitted!",
            icon: "success",
            timer: 2000, // Auto close after 2 seconds
            showConfirmButton: false, // Hide the OK button
          }).then(() => {
            navigation("/"); // Navigate to home page after alert closes
          });

          // Reset form fields correctly
          setFormData({
            name: "",
            email: "",
            mobile: "",
            subject: "",
            message: "",
          });

          setLoading(false); // Hide loader
        },
        (error) => {
          setLoading(false); // Hide loader
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Something went wrong!",
          });
          console.log("FAILED...", error.text);
        }
      );
  };


return (
  <>
   <section>

          <div className='relative w-full bg-cover bg-center bg-fixed py-20 md:py-25 -mt-4 pt-0'
            style={{ backgroundImage: `url(${bannerbg})` }}>

            <div className="absolute inset-0 bg-black/40 z-0"></div>

            <div className="relative z-10 text-3xl sm:text-4xl md:text-6xl font-black text-white mb-1 whitespace-nowrap text-center">
              Contact Us
            </div>
          </div>
        </section>

        <section className="bg-gray-50 py-16">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

              {/* Address */}
              <div className="group bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition duration-300">

                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 transition group-hover:bg-green-400">
                  <MapPin className="h-6 w-6 text-green-600 transition group-hover:text-white" />
                </div>

                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Our Address
                </h3>

                <p className="text-gray-600 leading-relaxed text-sm">
                  25 B-1, Rehman Complex, Jamia Nagar,<br />
                  Block C, Joga Bai Extension, Okhla,<br />
                  New Delhi, Delhi-110025
                </p>

              </div>

              {/* Phone */}
              <div className="group bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition duration-300">
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 group-hover:bg-green-400 transition">
                  <Phone className="h-6 w-6 text-green-600 group-hover:text-white transition" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Call Us
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  (+91) 8920-542248 <br />
                  (+91) 9899-166988
                </p>
              </div>

              {/* Email */}
              <div className="group bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition duration-300">
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 group-hover:bg-green-400 transition">
                  <Mail className="h-6 w-6 text-green-600 group-hover:text-white transition" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Email Us
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm break-words">
                  info@sunnatibrahim.com <br />
                  maktaba.sw@gmail.com <br />
                  admin@sunnatibrahim.com
                </p>
              </div>

            </div>
          </div>
        </section>
  <div className="w-full bg-gray-50 py-10">

    {/* Google Map Section */}
    

    {/* Contact Form Section */}
    <div className="max-w-3xl mx-auto mt-3 mb-10 p-10 bg-white border border-red-300 shadow-xl rounded-2xl shadow-md">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
        Contact Us
      </h2>

      <form
  //     action="mailto:adalrizvi@gmail.com"
  // method="POST"
  // encType="text/plain"
       onSubmit={sendEmail} 
       className="space-y-6">
        
        {/* Name */}
        <div>
          <label className="text-sm font-medium text-gray-700 block">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 mt-1 rounded-lg border border-gray-300 focus:ring-2 focus:ring-red-500 outline-none"
            placeholder="Enter your name"
            required
          />
        </div>

        {/* Email + Mobile */}
        <div className="flex  gap-6">
          <div  className="flex-1">
            <label className="text-sm font-medium text-gray-700 block">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 mt-1 rounded-lg border border-gray-300 focus:ring-2 focus:ring-red-500 outline-none"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="flex-1">
            <label className="text-sm font-medium text-gray-700 block">Mobile</label>
            <input
              type="number"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              className="w-full p-3 mt-1 rounded-lg border border-gray-300 focus:ring-2 focus:ring-red-500 outline-none"
              placeholder="Enter your mobile number"
              required
            />
          </div>
        </div>

        {/* Subject */}
        <div>
          <label className="text-sm font-medium text-gray-700 block">Subject</label>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className="w-full p-3 mt-1 rounded-lg border border-gray-300 focus:ring-2 focus:ring-red-500 outline-none"
            placeholder="Message subject"
            required
          />
        </div>

        {/* Message */}
        <div>
          <label className="text-sm font-medium text-gray-700 block">Message</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="5"
            className="w-full p-3 mt-1 rounded-lg border border-gray-300 focus:ring-2 focus:ring-red-500 outline-none"
            placeholder="Write your message here..."
            required
          ></textarea>
        </div>

        {/* Submit Button */}
        <div className="text-center">
          <button
            className="px-8 py-3 bg-red-600 hover:bg-red-700 transition-all text-white font-semibold rounded-lg"
            type="submit"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Send Message"}
          </button>
        </div>

      </form>
    </div>

     <div className="w-[90%] max-w-7xl mx-auto h-[50vh] rounded-2xl overflow-hidden shadow-lg ">
            <iframe
              // src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3606.4512424990558!2d55.486006574630245!3d25.322634826609946!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5f5df14e533d%3A0x73cc61cd6d65a7e3!2sSharjah%20Research%20Technology%20and%20Innovation%20Park!5e0!3m2!1sen!2sin!4v1740245269829!5m2!1sen!2sin"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7008.234744504523!2d77.284911!3d28.566238!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce38a2385d5fb%3A0x548c4ce65e6d3b24!2sMAKTABA%20SHAH%20WALIULLAH!5e0!3m2!1sen!2sus!4v1766144541980!5m2!1sen!2sus"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            ></iframe>
          </div>
  </div>

 
  </>
);

};

export default ContactUs;
