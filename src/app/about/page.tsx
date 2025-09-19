export default function AboutPage() {
  return (
    <section className="min-h-screen grid md:grid-cols-2 gap-10 items-center bg-lime-50 px-16 py-14">
      {/* Picture Left */}
      <div className="flex justify-center">
        <img
          src="/img.jpg"
          alt="About Picture"
          width={270}
          height={270}
          className="rounded-xl border-2 border-lime-600 shadow-md"
        />
      </div>

      {/* Text Right */}
      <div>
        <h2 className="text-4xl font-semibold text-lime-900 mb-6">
          Who We Are
        </h2>
        <p className="text-base text-gray-800 leading-7">
          The About page shares information about the project itself.  
          While the structure is consistent with the home page,  
          the design is slightly adjusted using different colors and  
          unique picture styling for variety and clarity.  
        </p>
      </div>
    </section>
  );
}
