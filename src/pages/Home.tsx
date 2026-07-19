import Navbar from "@/components/layout/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#0B0B0B] pt-20">
        <div className="flex h-[80vh] items-center justify-center">
          <h1 className="text-6xl font-bold text-[#D4AF37]">
            Hero Coming Next...
          </h1>
        </div>
      </main>
    </>
  );
}