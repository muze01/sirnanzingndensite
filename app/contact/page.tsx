export default function ContactPage() {
  return (
    <main className="px-6 py-20 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-6 text-[#1a1a2e]">Contact Us</h1>

      <form className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your Name"
          className="border p-3 rounded-md"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="border p-3 rounded-md"
        />

        <textarea
          placeholder="Your Message"
          className="border p-3 rounded-md h-32"
        />

        <button className="bg-[#1a7a3c] text-white py-3 rounded-md">
          Send Message
        </button>
      </form>
    </main>
  );
}
