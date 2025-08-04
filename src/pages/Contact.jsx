import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Data", name, email, message);

    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="flex flex-col justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col justify-between items-center gap-8  p-6"
      >
        <h3 className="py-4 text-center font-bold text-2xl">Contact Us</h3>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="p-2 w-60"
          type="name"
          placeholder="Enter your name"
        />
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="p-2 w-60"
          type="email"
          placeholder="Enter your email"
        />
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="p-4 w-60"
          type="message"
          placeholder="Message..."
        ></textarea>

        <button
          type="submit"
          className="bg-orange-500 p-2 w-60 text-white font-bold text-1xl"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default Contact;
