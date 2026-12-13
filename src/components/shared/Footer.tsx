import logo from "../../assets/logo-text.png";

const columns = [
  { title: "Product", links: ["Home", "Technologies", "Projects"] },
  { title: "Company", links: ["About", "Contact", "Careers"] },
  { title: "Legal", links: ["Privacy Policy", "Terms of Service"] },
];

const socials = ["GitHub", "Twitter", "LinkedIn"];

const linkClass = "text-sm text-gray-500 hover:text-pink-600 transition";

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <a href="#" className="flex items-center">
              <img className="h-9 w-auto" src={logo} alt="Dev-Stack" />
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-gray-500">
              Curated tech resources for developers building modern websites.
            </p>
            <div className="mt-4 flex gap-4">
              {socials.map((name) => (
                <a key={name} href="#" className={linkClass}>
                  {name}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-900">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className={linkClass}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-gray-200 pt-6 sm:flex-row">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Dev-Stack. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-xs text-gray-400 hover:text-pink-600 transition">
              Privacy
            </a>
            <a href="#" className="text-xs text-gray-400 hover:text-pink-600 transition">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;