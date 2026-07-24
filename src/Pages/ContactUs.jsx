import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import bannerbg from "/assets/images/quick/Adds-img2.png";
import { useNavigate } from "react-router-dom";
import { MapPin, Phone, Mail, Send } from "lucide-react";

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
    setLoading(true);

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
            text: "Your message has been sent successfully!",
            icon: "success",
            timer: 2000,
            showConfirmButton: false,
          }).then(() => {
            navigation("/");
          });

          setFormData({
            name: "",
            email: "",
            mobile: "",
            subject: "",
            message: "",
          });

          setLoading(false);
        },
        (error) => {
          setLoading(false);
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Something went wrong! Please try again.",
          });
          console.log("FAILED...", error.text);
        }
      );
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* HERO BANNER */}
      <section>
        <div
          className="relative w-full bg-cover bg-center bg-fixed py-12 md:py-16 text-center"
          style={{ backgroundImage: `url(${bannerbg})` }}
        >
          <div className="absolute inset-0 bg-slate-950/60 z-0"></div>
          <div className="relative z-10 text-3xl sm:text-4xl md:text-5xl font-black text-white font-outfit tracking-tight">
            Contact Us
          </div>
          <p className="relative z-10 text-slate-200 text-xs sm:text-sm mt-2 max-w-md mx-auto px-4 font-medium">
            Have questions about Qurbani bookings or donations? We are here to help 24/7.
          </p>
        </div>
      </section>

      {/* 3 CARDS SECTION - REDUCED VERTICAL GAP */}
      <section className="py-6 sm:py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Address */}
            <div className="group bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md border border-slate-200/80 transition duration-300">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 border border-emerald-100 group-hover:bg-[#0d3058] transition">
                <MapPin className="h-5 w-5 text-emerald-600 group-hover:text-white transition" />
              </div>
              <h3 className="text-base font-bold text-slate-800 mb-2 font-outfit">
                Our Address
              </h3>
              <p className="text-slate-600 leading-relaxed text-xs">
                25 B-1, Rehman Complex, Jamia Nagar,<br />
                Block C, Joga Bai Extension, Okhla,<br />
                New Delhi, Delhi-110025
              </p>
            </div>

            {/* Phone */}
            <div className="group bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md border border-slate-200/80 transition duration-300">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 border border-emerald-100 group-hover:bg-[#0d3058] transition">
                <Phone className="h-5 w-5 text-emerald-600 group-hover:text-white transition" />
              </div>
              <h3 className="text-base font-bold text-slate-800 mb-2 font-outfit">
                Call Us
              </h3>
              <p className="text-slate-600 leading-relaxed text-xs">
                (+91) 8920-542248 <br />
                (+91) 9899-166988
              </p>
            </div>

            {/* Email */}
            <div className="group bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md border border-slate-200/80 transition duration-300">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 border border-emerald-100 group-hover:bg-[#0d3058] transition">
                <Mail className="h-5 w-5 text-emerald-600 group-hover:text-white transition" />
              </div>
              <h3 className="text-base font-bold text-slate-800 mb-2 font-outfit">
                Email Us
              </h3>
              <p className="text-slate-600 leading-relaxed text-xs break-words">
                info@sunnatibrahim.com <br />
                maktaba.sw@gmail.com <br />
                admin@sunnatibrahim.com
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT FORM SECTION - REDUCED GAP */}
      <section className="pb-8">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-white border border-slate-200/90 shadow-md rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold text-center text-slate-900 font-outfit mb-2">
              Send Us a Message
            </h2>
            <p className="text-slate-500 text-xs text-center mb-6">
              Fill in the details below and our team will respond to you promptly.
            </p>

            <form onSubmit={sendEmail} className="space-y-4 text-xs">
              {/* Name */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Your Full Name <span className="text-rose-500">*</span></label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-3 rounded-xl border border-slate-300 focus:border-[#0d3058] focus:ring-2 focus:ring-[#0d3058]/10 outline-none transition font-medium"
                  placeholder="Enter your name"
                  required
                />
              </div>

              {/* Email + Mobile */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Email Address <span className="text-rose-500">*</span></label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full p-3 rounded-xl border border-slate-300 focus:border-[#0d3058] focus:ring-2 focus:ring-[#0d3058]/10 outline-none transition font-medium"
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Mobile Number <span className="text-rose-500">*</span></label>
                  <input
                    type="number"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    className="w-full p-3 rounded-xl border border-slate-300 focus:border-[#0d3058] focus:ring-2 focus:ring-[#0d3058]/10 outline-none transition font-medium"
                    placeholder="Enter mobile number"
                    required
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Subject <span className="text-rose-500">*</span></label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full p-3 rounded-xl border border-slate-300 focus:border-[#0d3058] focus:ring-2 focus:ring-[#0d3058]/10 outline-none transition font-medium"
                  placeholder="Message subject"
                  required
                />
              </div>

              {/* Message */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Message <span className="text-rose-500">*</span></label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full p-3 rounded-xl border border-slate-300 focus:border-[#0d3058] focus:ring-2 focus:ring-[#0d3058]/10 outline-none transition font-medium"
                  placeholder="Write your message here..."
                  required
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="text-center pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  style={{ backgroundColor: '#0d3058', color: '#ffffff' }}
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-xl text-xs font-bold shadow-md hover:opacity-90 transition cursor-pointer"
                >
                  <Send size={14} /> {loading ? "Sending Message..." : "Send Message"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* MAP SECTION */}
      <section className="pb-12 px-4">
        <div className="max-w-6xl mx-auto h-[350px] rounded-2xl overflow-hidden shadow-md border border-slate-200">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7008.234744504523!2d77.284911!3d28.566238!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce38a2385d5fb%3A0x548c4ce65e6d3b24!2sMAKTABA%20SHAH%20WALIULLAH!5e0!3m2!1sen!2sus!4v1766144541980!5m2!1sen!2sus"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full border-0"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
