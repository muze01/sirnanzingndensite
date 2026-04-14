export default function SupportPage() {
  return (
    <main className="px-6 py-20 max-w-4xl mx-auto text-center">
      <h1 className="text-4xl font-bold text-[#1a7a3c] mb-6">
        Support the Campaign
      </h1>

      <p className="text-lg text-gray-700 mb-8">
        Join us in building a better future for Langtang South.
      </p>

      <div className="flex flex-col md:flex-row gap-4 justify-center">
        <button className="bg-[#1a7a3c] text-white px-6 py-3 rounded-md">
          Donate
        </button>

        <button className="border-2 border-[#1a7a3c] text-[#1a7a3c] px-6 py-3 rounded-md">
          Volunteer
        </button>
      </div>
    </main>
  );
}
