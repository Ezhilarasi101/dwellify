import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

import { ROUTES } from "@/constants/routes";

function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link
              to={ROUTES.HOME}
              className="text-2xl font-bold"
            >
              Dwellify
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">
              A simple and modern platform for discovering properties
              and connecting buyers with sellers.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-semibold text-white">
              Explore
            </h3>

            <div className="mt-4 space-y-3 text-sm text-slate-400">
              <Link
                to={ROUTES.PROPERTIES}
                className="block transition hover:text-white"
              >
                Properties
              </Link>

              <Link
                to={ROUTES.ABOUT}
                className="block transition hover:text-white"
              >
                About Dwellify
              </Link>

              <Link
                to={ROUTES.CONTACT}
                className="block transition hover:text-white"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Sellers */}
          <div>
            <h3 className="font-semibold text-white">
              For Sellers
            </h3>

            <div className="mt-4 space-y-3 text-sm text-slate-400">
              <Link
                to={ROUTES.REGISTER}
                className="block transition hover:text-white"
              >
                List your property
              </Link>

              <Link
                to={ROUTES.LOGIN}
                className="block transition hover:text-white"
              >
                Seller login
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white">
              Contact
            </h3>

            <div className="mt-4 space-y-4 text-sm text-slate-400">

              <div className="flex items-start gap-3">
                <MapPin
                  size={17}
                  className="mt-0.5 shrink-0"
                />

                <span>
                  Chennai, Tamil Nadu
                </span>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  size={17}
                  className="mt-0.5 shrink-0"
                />

                <span>
                  hello@dwellify.com
                </span>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  size={17}
                  className="mt-0.5 shrink-0"
                />

                <span>
                  +91 98765 43210
                </span>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-slate-500">
          © 2026 Dwellify. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;