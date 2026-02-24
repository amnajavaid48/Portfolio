import { Mail, Github, Send, Linkedin, Info } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "amnajavaid219@gmail.com",
    link: "mailto:amnajavaid219@gmail.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/amna-javaid",
    link: "https://www.linkedin.com/in/amna-javaid-07785b315",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/amna-javaid",
    link: "https://github.com/",
  },
];

const Contact = () => {
  return (
    <section id="contact" className="bg-black text-white px-6 md:px-20 py-20">
      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <Info
          className="text-yellow-500 bg-yellow-500/10 p-2 rounded-full"
          size={40}
        />
        <h2 className="text-3xl md:text-4xl font-bold text-yellow-500">
          Contact Me
        </h2>
      </div>

      {/* Divider */}
      <div className="w-24 h-1 bg-yellow-500 mb-12 rounded-full"></div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="space-y-6">
          {contactInfo.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-white/5 border border-yellow-500/20 p-6 rounded-xl
                hover:border-yellow-500 transition duration-300 hover:scale-[1.02]"
              >
                <div className="flex items-center gap-4">
                  <Icon className="text-yellow-500" size={26} />
                  <div>
                    <p className="text-yellow-500 font-semibold">
                      {item.label}
                    </p>

                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        className="text-gray-400 text-sm hover:text-white transition"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-gray-400 text-sm">{item.value}</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact Form */}
        <form className="space-y-6 bg-white/5 p-8 rounded-xl border border-yellow-500/20">
          <div>
            <label className="text-sm text-gray-400">Your Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full mt-2 p-3 rounded-lg bg-black/40 border border-yellow-500/20 
              focus:outline-none focus:border-yellow-500 transition"
            />
          </div>

          <div>
            <label className="text-sm text-gray-400">Your Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full mt-2 p-3 rounded-lg bg-black/40 border border-yellow-500/20 
              focus:outline-none focus:border-yellow-500 transition"
            />
          </div>

          <div>
            <label className="text-sm text-gray-400">Your Message</label>
            <textarea
              rows={5}
              placeholder="Write your message..."
              className="w-full mt-2 p-3 rounded-lg bg-black/40 border border-yellow-500/20 
              focus:outline-none focus:border-yellow-500 transition"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-yellow-500 
            text-black px-6 py-3 rounded-lg font-semibold 
            hover:bg-yellow-400 transition duration-300"
          >
            <Send size={18} />
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
