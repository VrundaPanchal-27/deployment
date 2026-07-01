// function Contact() {
//   return (
//     <section className="mx-auto max-w-3xl px-6 py-20">
//       <h1 className="mb-10 text-center text-5xl font-bold text-cyan-400">
//         Contact Me
//       </h1>

//       <form className="rounded-2xl bg-slate-900 p-8 shadow-lg">
//         <div className="mb-5">
//           <label className="mb-2 block">Name</label>

//           <input
//             type="text"
//             placeholder="Enter your name"
//             className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 outline-none focus:border-cyan-400"
//           />
//         </div>

//         <div className="mb-5">
//           <label className="mb-2 block">Email</label>

//           <input
//             type="email"
//             placeholder="Enter your email"
//             className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 outline-none focus:border-cyan-400"
//           />
//         </div>

//         <div className="mb-5">
//           <label className="mb-2 block">Message</label>

//           <textarea
//             rows="5"
//             placeholder="Your message"
//             className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 outline-none focus:border-cyan-400"
//           ></textarea>
//         </div>

//         <button
//           className="w-full rounded-lg bg-cyan-500 py-3 font-semibold transition hover:bg-cyan-600"
//           type="submit"
//         >
//           Send Message
//         </button>
//       </form>
//     </section>
//   );
// }

// export default Contact;



// function Contact() {
//   return (
//     <section id="contact" className="py-24 px-6">
//       <div className="max-w-5xl mx-auto">

//         <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
//           Contact Me
//         </h2>

//         <div className="grid lg:grid-cols-2 gap-10">

//           <div className="bg-slate-900 p-8 rounded-3xl">
//             <h3 className="text-2xl font-bold mb-6">
//               Let's Connect
//             </h3>

//             {/* <p className="text-gray-400 mb-8">
//               Feel free to reach out for collaboration,
//               internships, or opportunities.
//             </p> */}

//             <div className="space-y-4">
//               <p>📧 vrundapanchal2705@gmail.com</p>
//               <p>📍 Ahmedabad, Gujarat</p>

//               <a
//                 href="https://github.com/ShrutiKariya-10"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="block text-purple-400"
//               >
//                 GitHub
//               </a>

//               <a
//                 href="https://www.linkedin.com/in/shruti-kariya-64b8b9387/"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="block text-cyan-400"
//               >
//                 LinkedIn
//               </a>
//             </div>
//           </div>

//           <form className="bg-slate-900 p-8 rounded-3xl space-y-4">

//             <input
//               type="text"
//               placeholder="Your Name"
//               className="w-full p-4 bg-slate-800 rounded-xl outline-none"
//             />

//             <input
//               type="email"
//               placeholder="Your Email"
//               className="w-full p-4 bg-slate-800 rounded-xl outline-none"
//             />

//             <textarea
//               rows="5"
//               placeholder="Your Message"
//               className="w-full p-4 bg-slate-800 rounded-xl outline-none"
//             />

//             <button
//               className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 font-semibold"
//             >
//               Send Message
//             </button>

//           </form>

//         </div>

//       </div>
//     </section>
//   );
// }

// export default Contact;


import { useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");


  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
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
          message: formData.message
        },

        import.meta.env.VITE_EMAILJS_PUBLIC_KEY

      );


      setStatus("Message sent successfully ✅");


      setFormData({
        name: "",
        email: "",
        message: ""
      });


    } catch (error) {

      console.log("EmailJS Error:", error);

      setStatus("Failed to send message ❌");

    }


    finally {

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


            <h3 className="text-2xl font-bold mb-6">
              Let's Connect
            </h3>



            <div className="space-y-4">


              <p>
                📧 vrundapanchal2705@gmail.com
              </p>


              <p>
                📍 Ahmedabad, Gujarat
              </p>



              <a
                href="https://github.com/ShrutiKariya-10"
                target="_blank"
                rel="noreferrer"
                className="block text-purple-400"
              >
                GitHub
              </a>



              <a
                href="https://www.linkedin.com/in/shruti-kariya-64b8b9387/"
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
                loading 
                ? "opacity-50 cursor-not-allowed" 
                : ""
              }`}

            >

              {
                loading 
                ? "Sending..." 
                : "Send Message"
              }


            </button>





            {
              status && (

                <p className="text-center mt-4">

                  {status}

                </p>

              )
            }




          </form>



        </div>



      </div>


    </section>

  );

}


export default Contact;