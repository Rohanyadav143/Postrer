import poster from "../assets/poster.webp";

function About() {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-6 py-20 lg:flex-row">
        <div className="flex-1">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Welcome to Postrer
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-tight text-gray-900">
            Share Your
            <span className="text-blue-600"> Moments </span>
            With The World
          </h1>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Postrer is a modern image-sharing platform where users can upload
            beautiful photos, write descriptions, and explore memories shared by
            others. The goal is to provide a clean, fast, and user-friendly
            experience for everyone.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <span className="rounded-lg bg-white px-5 py-3 shadow">
              📷 Image Upload
            </span>

            <span className="rounded-lg bg-white px-5 py-3 shadow">
              ⚡ Fast Performance
            </span>

            <span className="rounded-lg bg-white px-5 py-3 shadow">
              ☁ Cloud Storage
            </span>
          </div>
        </div>

        <div className="flex-1">
          <img
            src={poster}
            alt="ImageHub"
            className="w-full rounded-3xl shadow-2xl"
          />
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="mb-12 text-center text-4xl font-bold">
          Why Choose Postrer?
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-8 shadow-lg transition hover:-translate-y-2">
            <div className="mb-5 text-5xl">📤</div>
            <h3 className="mb-4 text-2xl font-semibold">Easy Upload</h3>
            <p className="text-gray-600">
              Upload your favorite images in seconds with a clean and intuitive
              interface.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-lg transition hover:-translate-y-2">
            <div className="mb-5 text-5xl">🌍</div>
            <h3 className="mb-4 text-2xl font-semibold">Explore Posts</h3>
            <p className="text-gray-600">
              Discover amazing pictures shared by users from different places.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-lg transition hover:-translate-y-2">
            <div className="mb-5 text-5xl">🔒</div>
            <h3 className="mb-4 text-2xl font-semibold">Secure Storage</h3>
            <p className="text-gray-600">
              Images are stored safely using ImageKit for fast and reliable
              delivery.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
