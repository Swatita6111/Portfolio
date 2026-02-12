import { useState } from "react";
import axios from "axios";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = async () => {
    await axios.post("http://localhost:5000/api/contact", form);
    alert("Message sent!");
  };

  return (
    <div className="min-h-screen pt-24 px-6 max-w-xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Contact Me</h2>

      <input className="input" placeholder="Name" onChange={e => setForm({...form, name: e.target.value})} />
      <input className="input" placeholder="Email" onChange={e => setForm({...form, email: e.target.value})} />
      <textarea className="input h-32" placeholder="Message" onChange={e => setForm({...form, message: e.target.value})} />
      <button className="btn w-full mt-3" onClick={submit}>Send</button>
    </div>
  );
}