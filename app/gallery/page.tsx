import Image from "next/image";

export default function GalleryPage() {
  return (
    <main className="px-6 py-20 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold mb-10 text-[#1a1a2e]">Gallery</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {[1, 2, 3, 4, 5, 6].map((img) => (
          <div key={img} className="relative aspect-square">
            <Image
              src={`/uploads/${img}.jpg`} // replace with real images
              alt="Gallery"
              fill
              className="object-cover rounded-lg"
            />
          </div>
        ))}
      </div>
    </main>
  );
}
