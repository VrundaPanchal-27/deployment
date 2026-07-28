import { useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,

        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,

        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },

        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );

      setStatus("Message sent successfully ✅");

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.log("EmailJS Error:", error);

      setStatus("Failed to send message ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          Contact Me
        </h2>

        <div className="grid lg:grid-cols-2 gap-10">
          <div className="bg-slate-900 p-8 rounded-3xl">
            <h3 className="text-2xl font-bold mb-6">Let's Connect</h3>

            <div className="space-y-4">
              <p>📧 vrundapanchal2705@gmail.com</p>

              <p>📍 Ahmedabad, Gujarat</p>

              <a
                href="https://github.com/VrundaPanchal-27"
                target="_blank"
                rel="noreferrer"
                className="block text-purple-400"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/panchal-vrunda-aab89437b/"
                target="_blank"
                rel="noreferrer"
                className="block text-cyan-400"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-slate-900 p-8 rounded-3xl space-y-4"
          >
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className="w-full p-4 bg-slate-800 rounded-xl outline-none"
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
              className="w-full p-4 bg-slate-800 rounded-xl outline-none"
            />

            <textarea
              rows="5"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              required
              className="w-full p-4 bg-slate-800 rounded-xl outline-none"
            />

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 font-semibold ${
                loading ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

            {status && <p className="text-center mt-4">{status}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
