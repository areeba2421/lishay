export default function LearningPlatform() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white text-gray-800">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-extrabold text-blue-700 tracking-wide">EduSmart</h1>
          <nav className="space-x-6 font-medium text-gray-700">
            <a href="#" className="hover:text-blue-600">Home</a>
            <a href="#" className="hover:text-blue-600">Courses</a>
            <a href="#" className="hover:text-blue-600">About</a>
            <a href="#" className="hover:text-blue-600">Contact</a>
          </nav>
        </div>
      </header>

      {/* Banner (Pic 1) */}
      <section className="relative">
        <img
          src="pic.jpg"
          alt="Learning Banner"
          className="w-500 h-100 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent flex flex-col justify-center px-8">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg">
            Learn Anytime, Anywhere
          </h2>
          <p className="mt-3 text-white/90 max-w-2xl">
            Access high-quality courses designed by industry experts to help you 
            achieve your goals.
          </p>
          <button className="mt-5 w-max px-6 py-3 bg-blue-700 text-white text-lg font-semibold rounded-lg hover:bg-blue-600 shadow-md transition">
            Start Learning
          </button>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-12 space-y-12">
        {/* Features */}
        <section className="grid md:grid-cols-3 gap-8">
          <div className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-blue-700">Expert Mentors</h3>
            <p className="text-gray-600 mt-2">
              Learn from professionals with real-world experience in their fields.
            </p>
          </div>
          <div className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-blue-700">Flexible Learning</h3>
            <p className="text-gray-600 mt-2">
              Study at your own pace with 24/7 access to course materials.
            </p>
          </div>
          <div className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-blue-700">Certifications</h3>
            <p className="text-gray-600 mt-2">
              Earn recognized certificates to showcase your skills and knowledge.
            </p>
          </div>
        </section>

        {/* Course Highlight with Pic 2 */}
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-blue-700">Featured Course</h3>
            <p className="text-gray-700 leading-relaxed">
              Master Web Development with our comprehensive course covering 
              HTML, CSS, JavaScript, and modern frameworks. Perfect for 
              beginners and professionals looking to upgrade their skills.
            </p>
            <ul className="list-disc list-inside text-gray-700">
              <li>Hands-on projects & assignments</li>
              <li>1-on-1 mentorship sessions</li>
              <li>Lifetime access to course materials</li>
              <li>Industry-recognized certification</li>
            </ul>
            <button className="mt-4 px-5 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-600 transition">
              Enroll Now
            </button>
          </div>
          <img
            src="img.jpg"
            alt="Featured Course"
            className="w-90 h-72 object-cover rounded-xl shadow-lg"
          />
        </section>

        {/* Motivation Quote */}
        <div className="bg-blue-100 rounded-xl p-6 shadow-md text-center">
          <p className="text-lg font-semibold text-blue-700 italic">
            “Education is the passport to the future, for tomorrow belongs 
            to those who prepare for it today.” – Malcolm X
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-12">
        <div className="max-w-6xl mx-auto p-6 text-center text-sm">
          © 2025 EduSmart. Empowering Minds Everywhere.
        </div>
      </footer>
    </div>
  );
}
