export default function Contact() {
  return (
    <div className="min-h-screen grid md:grid-cols-2 gap-10 items-center bg-rose-50 px-16 py-14">
      {/* Text Left */}
      <div>
        <h1 className="text-4xl font-bold text-rose-900 mb-6">Reach Us</h1>
        <p className="text-base text-gray-700 leading-7">
          On the Contact page, visitors can find ways to connect.  
          The idea is to maintain balance between text and images.  
          The layout remains clear, responsive, and easy to follow.  
        </p>
      </div>

      {/* Picture Right */}
      <div className="flex justify-center">
        <img
          src="/img.jpg"
          alt="Contact Picture"
          width={270}
          height={270}
          className="rounded-2xl border-2 border-rose-500 shadow-lg"
        />
      </div>
    </div>
  );
}
