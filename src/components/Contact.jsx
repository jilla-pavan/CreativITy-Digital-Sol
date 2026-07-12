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
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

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
      className="
        bg-black

        py-20
        sm:py-24
        lg:py-28

        px-4
        sm:px-6
        md:px-8
        lg:px-12

        border-t
      "
      style={{
        borderColor: "rgba(255,255,255,0.07)",
      }}
    >
      <div className="px-5 sm:px-8 md:px-12 lg:px-16">
        <SectionLabel>Get in touch</SectionLabel>

        <h2
          className="
                  font-serif
                  font-light
                  leading-[1.1]
      
                  text-[2rem]
                  sm:text-[2.4rem]
                  lg:text-[2.75rem]
      
                  max-w-full
                  sm:max-w-lg
                  md:max-w-xl
      
                  mb-12
                  lg:mb-16
                "
        >
          Let's build something that earns its place.
          <br className="hidden sm:block" />
          <span className="sm:hidden"> </span>
        </h2>
      </div>
      <div
        className="
          grid
          grid-cols-1
          xl:grid-cols-2

          gap-14
          lg:gap-20
          xl:gap-24

          items-start
        "
      >
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p
            className="
              text-[0.9rem]
              sm:text-[0.9375rem]

              text-muted
              font-light

              leading-[1.8]

              mb-8
              sm:mb-10

              max-w-xl
              p-6
            "
          >
            We take on a limited number of projects each quarter to give every
            client full attention. If you're ready to invest in a digital
            product that performs — we'd love to hear from you.
          </p>

          <div
            className="
              flex
              flex-col
              gap-4

              border-t

              pt-6
              sm:pt-8
              p-6
            "
            style={{
              borderColor: "rgba(255,255,255,0.07)",
            }}
          >
            {details.map(({ label, value }) => (
              <div
                key={label}
                className="
                  flex
                  flex-col
                  sm:flex-row

                  sm:justify-between
                  sm:items-start

                  gap-2

                  border-b
                  pb-4
                "
                style={{
                  borderColor: "rgba(255,255,255,0.07)",
                }}
              >
                <span
                  className="
                    text-[11px]
                    sm:text-[12px]

                    tracking-[0.12em]
                    uppercase

                    text-muted
                  "
                >
                  {label}
                </span>

                {Array.isArray(value) ? (
                  <div className="flex flex-col sm:items-end gap-1">
                    {value.map((item) => (
                      <a
                        key={item.text}
                        href={item.href}
                        className="
                          text-[0.85rem]
                          sm:text-[0.875rem]

                          text-cream
                          no-underline

                          hover:text-gold

                          transition-colors
                          duration-200
                        "
                      >
                        {item.text}
                      </a>
                    ))}
                  </div>
                ) : (
                  <span
                    className="
                      text-[0.85rem]
                      sm:text-[0.875rem]

                      text-cream
                    "
                  >
                    {value}
                  </span>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* FORM */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
            delay: 0.15,
          }}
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
              className="min-h-[140px] sm:min-h-[180px]"
            />
            <label>Tell us about your project</label>
          </div>

          <button
            type="submit"
            className="
              mt-6
              sm:mt-8

              w-full
              sm:w-auto

              sm:self-start

              px-8
              sm:px-10

              py-4

              text-[11px]
              sm:text-[13px]

              font-medium
              tracking-[0.08em]
              uppercase

              bg-cream
              text-black

              border-none
              cursor-pointer

              transition-all
              duration-300

              hover:bg-gold-light
              hover:-translate-y-[2px]
            "
            style={{
              clipPath:
                "polygon(14px 0%,100% 0%,100% calc(100% - 14px),calc(100% - 14px) 100%,0% 100%,0% 14px)",
            }}
          >
            Start a conversation →
          </button>
        </motion.form>
      </div>
    </section>
  );
}
