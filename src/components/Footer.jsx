function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20 py-10">

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">

        <div>
          <h2 className="text-xl font-bold mb-3">
            Microsoft Club
          </h2>
          <p className="text-gray-400">
            Building the future with technology and innovation.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Pages</h3>
          <p className="text-gray-400">Home</p>
          <p className="text-gray-400">Team</p>
          <p className="text-gray-400">Projects</p>
          <p className="text-gray-400">Contact</p>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Connect</h3>
          <p className="text-gray-400">LinkedIn</p>
          <p className="text-gray-400">GitHub</p>
          <p className="text-gray-400">Instagram</p>
        </div>

      </div>

      <div className="text-center mt-10 text-gray-500">
        © 2026 Microsoft Club
      </div>

    </footer>
  );
}

export default Footer;