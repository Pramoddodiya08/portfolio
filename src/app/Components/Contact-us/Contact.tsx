"use client";
import React, { useState, ChangeEvent, FormEvent } from "react";
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { motion } from "framer-motion";

// Define the type for form values
interface ContactFormValues {
  Name: string;
  Phone: string;
  Email: string;
  Comments: string;
}

const Contact = () => {
  const [values, setValues] = useState<ContactFormValues>({
    Name: "",
    Phone: "",
    Email: "",
    Comments: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((prevState) => ({
      ...prevState,
      [name as keyof ContactFormValues]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData();
    (Object.keys(values) as (keyof ContactFormValues)[]).forEach((key) => {
      formData.append(key, values[key]);
    });
    try {
      await fetch("/api/submit-contact", { method: "POST", body: formData });
      alert("Form submitted successfully!");
      setValues({ Name: "", Phone: "", Email: "", Comments: "" });
    } catch (error) {
      console.error("Submission error:", error);
      alert("An error occurred. Please try again.");
    }
  };

  return (
    <div
      id="contact-section"
      className="bg-[#050505] py-32 min-h-screen flex items-center overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 w-full">
        
        <div className="text-center mb-16">
          <span className="font-black uppercase tracking-widest text-primary text-sm mb-4 block">
            Connection
          </span>
          <h2 className="text-5xl md:text-7xl font-black mb-6 text-white uppercase tracking-tighter leading-none">
            Get In <span className="text-secondary">Touch</span>
          </h2>
          <p className="text-lg text-foreground/50 max-w-2xl mx-auto font-light">
            Let&apos;s collaborate on building the next generation of digital products.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Form Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              {(["Name", "Phone", "Email"] as (keyof ContactFormValues)[]).map(
                (field) => (
                  <div key={field} className="relative">
                    <input
                      type={
                        field === "Email"
                          ? "email"
                          : field === "Phone"
                          ? "tel"
                          : "text"
                      }
                      name={field}
                      value={values[field]}
                      onChange={handleChange}
                      placeholder=" "
                      className="peer w-full p-4 bg-transparent text-white border-b-2 border-white/10 rounded-none 
                      transition duration-300 ease-in-out 
                      focus:border-primary focus:outline-none"
                    />
                    <label className="absolute left-4 top-4 text-foreground/30 text-sm uppercase font-black tracking-widest transition-all duration-300 peer-focus:text-primary peer-focus:-translate-y-8 peer-focus:text-xs peer-[:not(:placeholder-shown)]:-translate-y-8 peer-[:not(:placeholder-shown)]:text-xs">
                      {field}
                    </label>
                  </div>
                )
              )}
              
              <div className="relative">
                <textarea
                  name="Comments"
                  value={values.Comments}
                  onChange={handleChange}
                  placeholder=" "
                  className="peer w-full p-4 bg-transparent text-white border-b-2 border-white/10 rounded-none 
                  transition duration-300 ease-in-out 
                  focus:border-primary focus:outline-none h-32"
                />
                <label className="absolute left-4 top-4 text-foreground/30 text-sm uppercase font-black tracking-widest transition-all duration-300 peer-focus:text-primary peer-focus:-translate-y-8 peer-focus:text-xs peer-[:not(:placeholder-shown)]:-translate-y-8 peer-[:not(:placeholder-shown)]:text-xs">
                  Message
                </label>
              </div>

              <button
                type="submit"
                className="group relative w-full p-4 bg-transparent border-2 border-primary text-primary font-black uppercase tracking-widest 
                  hover:bg-primary hover:text-black 
                  transition duration-500 ease-in-out 
                  shadow-[0_0_15px_rgba(255,183,3,0.1)] hover:shadow-[0_0_25px_rgba(255,183,3,0.4)]"
              >
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Details Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div className="space-y-10">
              {[
                {
                  icon: <FaPhone />,
                  title: "Call Us At",
                  content: "+91 95107 03300",
                },
                {
                  icon: <FaEnvelope />,
                  title: "Email Us",
                  content: "dodiyapramod3@gmail.com",
                },
                {
                  icon: <FaMapMarkerAlt />,
                  title: "Location",
                  content: "Ahmedabad, Gujarat, India",
                },
              ].map((contact, index) => (
                <div
                  key={index}
                  className="flex items-center group cursor-pointer"
                >
                  <div className="w-12 h-12 flex items-center justify-center bg-card border border-border/50 text-secondary group-hover:text-primary group-hover:border-primary transition-all duration-300 mr-6 text-xl">
                    {contact.icon}
                  </div>
                  <div>
                    <h3 className="font-black text-white uppercase tracking-widest text-xs mb-1">
                      {contact.title}
                    </h3>
                    <p className="text-foreground/50 text-sm font-light">{contact.content}</p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Minimalist Map or Graphic Placeholder */}
            <div className="mt-10 h-32 bg-card border border-border/30 flex items-center justify-center">
              <span className="text-foreground/20 text-xs uppercase tracking-widest font-black">Interactive Map Coming Soon</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
