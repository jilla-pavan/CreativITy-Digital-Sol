import { useState } from "react";
import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";

const details = [
  { label: "Email", value: "hello@cds.com" },
  {
    label: "Phone",
    value: [
      { text: "+91 99232 14340", href: "tel:+919923214340" },
      { text: "+91 89789 79640", href: "tel:+918978979640" },
    ],
  },
  { label: "Based in", value: "Hyderabad · Pan-India" },
  { label: "Response time", value: "Within 24 hours" },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappNumber = "919923214340";

    const text = `
🚀 *New Project Inquiry*

👤 Name: ${form.name}
📧 Email: ${form.email}
🏢 Company: ${form.company || "N/A"}

📝 Project Details:
${form.message}
`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      text,
    )}`;

    window.open(url, "_blank");
  };

  return (
    <section
      id="contact"
      className="bg-black py-28 px-6 md:px-12 border-t"
      style={{ borderColor: "rgba(255,255,255,0.07)" }}
    >
      <SectionLabel>Get in touch</SectionLabel>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="font-serif text-[clamp(2.25rem,3.5vw,3.5rem)] font-light leading-[1.1] mb-6">
            Let's build something that earns its place.
          </h2>

          <p className="text-[0.9375rem] text-muted font-light leading-[1.8] mb-10">
            We take on a limited number of projects each quarter to give every
            client full attention. If you're ready to invest in a digital
            product that performs — we'd love to hear from you.
          </p>

          <div
            className="flex flex-col gap-4 border-t pt-8"
            style={{ borderColor: "rgba(255,255,255,0.07)" }}
          >
            {details.map(({ label, value }) => (
              <div
                key={label}
                className="flex justify-between items-start border-b pb-4"
                style={{ borderColor: "rgba(255,255,255,0.07)" }}
              >
                <span className="text-[0.75rem] tracking-[0.12em] uppercase text-muted">
                  {label}
                </span>

                {Array.isArray(value) ? (
                  <div className="flex flex-col items-end gap-1">
                    {value.map((item) => (
                      <a
                        key={item.text}
                        href={item.href}
                        className="text-[0.875rem] text-cream no-underline hover:text-gold transition-colors duration-200"
                      >
                        {item.text}
                      </a>
                    ))}
                  </div>
                ) : (
                  <span className="text-[0.875rem] text-cream">{value}</span>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex flex-col"
        >
          <div className="float-label-field">
            <input
              type="text"
              name="name"
              placeholder=" "
              value={form.name}
              onChange={handleChange}
              required
            />
            <label>Your name</label>
          </div>

          <div className="float-label-field">
            <input
              type="email"
              name="email"
              placeholder=" "
              value={form.email}
              onChange={handleChange}
              required
            />
            <label>Email address</label>
          </div>

          <div className="float-label-field">
            <input
              type="text"
              name="company"
              placeholder=" "
              value={form.company}
              onChange={handleChange}
            />
            <label>Company / Project</label>
          </div>

          <div className="float-label-field">
            <textarea
              name="message"
              placeholder=" "
              value={form.message}
              onChange={handleChange}
              required
            />
            <label>Tell us about your project</label>
          </div>

          <button
            type="submit"
            className="mt-8 self-start text-[0.8125rem] font-medium tracking-[0.08em] uppercase bg-cream text-black px-10 py-4 border-none cursor-pointer hover:bg-gold-light transition-colors duration-200"
          >
            Start a conversation →
          </button>
        </motion.form>
      </div>
    </section>
  );
}
