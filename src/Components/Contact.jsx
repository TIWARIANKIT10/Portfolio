import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

const ContactSection = () => {
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();

    const form = event.target;
    const checkbox = form.querySelector("#human");

    if (!checkbox.checked) {
      toast.error("Please confirm you are human.");
      return;
    }

    setLoading(true);

    const formData = new FormData(form);
    formData.append("access_key", "0d250155-a684-49db-bfe6-dc05fe8be2a3");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Form submitted successfully!");
        form.reset();
      } else {
        toast.error("Submission failed. Please try again.");
        console.log("Error", data);
      }
    } catch (error) {
      toast.error("Something went wrong.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="bg-black text-white py-16 px-6 lg:px-36">
      <Toaster position="top-right" reverseOrder={false} />

      <h1 className="text-4xl font-bold text-center mb-10">
        Get in{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
          touch
        </span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Panel */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Let's talk</h2>
          <p className="text-gray-400">
            Feel free to reach out for new projects, collaborations, or just to
            say hello!
          </p>
          <div className="space-y-2">
            <p>
              <strong>Email:</strong>{" "}
              <span className="text-purple-400">
                00tiwariankit00@gmail.com
              </span>
            </p>
            <p>
              <strong>Phone:</strong>{" "}
              <span className="text-orange-400">+977 9805868160</span>
            </p>
            <p>
              <strong>Location:</strong>{" "}
              <span className="text-pink-400">Pokhara , Nepal</span>
            </p>
          </div>
        </div>

        {/* Right Panel - Contact Form */}
        <form onSubmit={onSubmit} className="space-y-6">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full bg-[#111] text-white p-4 rounded-md border border-gray-700 focus:outline-none focus:border-purple-500"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="w-full bg-[#111] text-white p-4 rounded-md border border-gray-700 focus:outline-none focus:border-purple-500"
          />
          <textarea
            rows="5"
            name="message"
            placeholder="Write your message here"
            required
            className="w-full bg-[#111] text-white p-4 rounded-md border border-gray-700 focus:outline-none focus:border-purple-500"
          ></textarea>

          {/* CAPTCHA Placeholder */}
          <div className="flex items-center gap-3">
            <input type="checkbox" id="human" className="w-5 h-5" />
            <label htmlFor="human" className="text-sm">
              I am human
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`bg-gradient-to-r from-pink-500 to-orange-500 text-white py-3 px-6 rounded-md hover:scale-105 transition-transform duration-300 ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Sending..." : "Submit now"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
