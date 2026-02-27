import React, { useState } from "react";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your message has been sent.`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="container my-5">
      <div className="row">
        {/* Left Section */}
        <div className="col-md-6 mb-4">
          <h2 className="text-success mb-4">Contact Us</h2>
          <p className="text-muted">
            Have questions or suggestions about our library?  
            Fill out the form below or reach us using the details provided.
          </p>

          <ul className="list-unstyled mt-4">
            <li><strong>📍 Address:</strong> 123 Library Street, Knowledge City</li>
            <li><strong>📞 Phone:</strong> +91 98765 43210</li>
            <li><strong>📧 Email:</strong> library@support.com</li>
            <li><strong>🕒 Hours:</strong> Mon - Fri, 9:00 AM - 6:00 PM</li>
          </ul>
        </div>

        {/* Right Section (Form) */}
        <div className="col-md-6">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h4 className="card-title mb-4">Send us a message</h4>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Message</label>
                  <textarea
                    name="message"
                    rows="4"
                    className="form-control"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Type your message..."
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-success w-100">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

