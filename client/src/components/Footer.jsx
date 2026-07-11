function Footer() {
  return (
    <footer className="mt-10 border-t bg-gray-600">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-sm text-white sm:flex-row">
        <p>© 2026 Postrer. All rights reserved.</p>

        <div className="flex items-center gap-6">
          <a href="#" className="transition hover:text-yellow-300">
            Privacy
          </a>

          <a href="#" className="transition hover:text-yellow-300">
            Terms
          </a>

          <a href="#" className="transition hover:text-yellow-300">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
