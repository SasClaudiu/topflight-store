const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1d1d1f] text-[#a1a1a6] py-8">
      <div className="container px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
          <div>
            <h3 className="text-white text-sm font-semibold mb-2">Platforms</h3>
            <ul className="space-y-1.5">
              <li>
                <a
                  href="#"
                  className="text-[13px] hover:text-white transition-colors"
                >
                  Electronics
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[13px] hover:text-white transition-colors"
                >
                  Wearables
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[13px] hover:text-white transition-colors"
                >
                  Gaming
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[13px] hover:text-white transition-colors"
                >
                  Accessories
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-sm font-semibold mb-2">Resources</h3>
            <ul className="space-y-1.5">
              <li>
                <a
                  href="#"
                  className="text-[13px] hover:text-white transition-colors"
                >
                  Documentation
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[13px] hover:text-white transition-colors"
                >
                  Shipping Info
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[13px] hover:text-white transition-colors"
                >
                  Returns Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[13px] hover:text-white transition-colors"
                >
                  Size Guide
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-sm font-semibold mb-2">Support</h3>
            <ul className="space-y-1.5">
              <li>
                <a
                  href="#"
                  className="text-[13px] hover:text-white transition-colors"
                >
                  Help Center
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[13px] hover:text-white transition-colors"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[13px] hover:text-white transition-colors"
                >
                  Order Status
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[13px] hover:text-white transition-colors"
                >
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-sm font-semibold mb-2">Company</h3>
            <ul className="space-y-1.5">
              <li>
                <a
                  href="#"
                  className="text-[13px] hover:text-white transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[13px] hover:text-white transition-colors"
                >
                  Careers
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[13px] hover:text-white transition-colors"
                >
                  Press
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[13px] hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-[#424245]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-[12px]">
              Copyright © 2025 TopFlight Store. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-[12px] hover:text-white transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-[12px] hover:text-white transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-[12px] hover:text-white transition-colors"
              >
                Sales Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
