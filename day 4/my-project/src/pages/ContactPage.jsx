import { useState } from "react";

function ContactPage() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() === "" || message.trim() === "") return;
    setSent(true);
    setName("");
    setMessage("");
  };

  return (
    <div className="space-y-4 max-w-md">
      <h1 className="text-2xl font-bold text-gray-900">Contact Me</h1>
      {sent && (
        <p className="p-3 bg-green-100 text-green-700 rounded-lg text-sm">
          Thanks! Your message was submitted.
        </p>
      )}
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg"
        />
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Your message"
          rows={3}
          className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg cursor-pointer"
        >
          Send
        </button>
      </form>
    </div>
  );
}

export default ContactPage;