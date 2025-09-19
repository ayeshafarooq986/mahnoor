export default function Home() {
  return (
    <main className="min-h-screen grid md:grid-cols-2 gap-10 items-center bg-slate-100 px-16 py-14">
      {/* Text Side */}
      <div>
        <h1 className="text-5xl font-bold text-indigo-800 mb-6">Home Section</h1>
        <p className="text-base text-gray-700 leading-7">
          This is the main entry point of our demo website.  
          The layout is simple yet effective, using two columns.  
          On the left, content explains the purpose, while on the right,  
          an image complements the design for better presentation.  
        </p>
      </div>

      {/* Picture Side */}
      <div className="flex justify-center">
        <img
          src="/img.jpg"
          alt="Home Picture"
          width={270}
          height={270}
          className="rounded-lg border-2 border-indigo-500 shadow-xl"
        />
      </div>
    </main>
  );
}
