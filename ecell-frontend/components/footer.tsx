import Link from "next/link";
import { Mail, Linkedin, Twitter, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div className="animate-fade-in">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <h3 className="font-bold text-xl">E-Cell</h3>
            </div>
            <p className="text-sm text-gray-200 leading-relaxed">
              Fostering innovation and entrepreneurship in our college
              community.
            </p>
          </div>

          {/* Quick Links */}
          <div className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <h4 className="font-bold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/"
                  className="group inline-flex items-center gap-2 hover:text-accent transition-all duration-300 hover:translate-x-1"
                >
                  <span className="w-0 h-0.5 bg-accent group-hover:w-3 transition-all duration-300"></span>
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 hover:text-accent transition-all duration-300 hover:translate-x-1"
                >
                  <span className="w-0 h-0.5 bg-accent group-hover:w-3 transition-all duration-300"></span>
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/events"
                  className="group inline-flex items-center gap-2 hover:text-accent transition-all duration-300 hover:translate-x-1"
                >
                  <span className="w-0 h-0.5 bg-accent group-hover:w-3 transition-all duration-300"></span>
                  Events
                </Link>
              </li>
              <li>
                <Link
                  href="/blogs"
                  className="group inline-flex items-center gap-2 hover:text-accent transition-all duration-300 hover:translate-x-1"
                >
                  <span className="w-0 h-0.5 bg-accent group-hover:w-3 transition-all duration-300"></span>
                  Blogs
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <h4 className="font-bold mb-4 text-lg">Resources</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#"
                  className="group inline-flex items-center gap-2 hover:text-accent transition-all duration-300 hover:translate-x-1"
                >
                  <span className="w-0 h-0.5 bg-accent group-hover:w-3 transition-all duration-300"></span>
                  Mentorship
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="group inline-flex items-center gap-2 hover:text-accent transition-all duration-300 hover:translate-x-1"
                >
                  <span className="w-0 h-0.5 bg-accent group-hover:w-3 transition-all duration-300"></span>
                  Funding
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="group inline-flex items-center gap-2 hover:text-accent transition-all duration-300 hover:translate-x-1"
                >
                  <span className="w-0 h-0.5 bg-accent group-hover:w-3 transition-all duration-300"></span>
                  Workshops
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="group inline-flex items-center gap-2 hover:text-accent transition-all duration-300 hover:translate-x-1"
                >
                  <span className="w-0 h-0.5 bg-accent group-hover:w-3 transition-all duration-300"></span>
                  Network
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <h4 className="font-bold mb-4 text-lg">Connect</h4>
            <p className="text-sm text-gray-200 mb-4">
              Follow us on social media
            </p>
            <div className="flex gap-3">
              <a
                href="mailto:contact@ecell.com"
                className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-accent hover:scale-110 transition-all duration-300 shadow-lg"
              >
                <Mail size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-accent hover:scale-110 transition-all duration-300 shadow-lg"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-accent hover:scale-110 transition-all duration-300 shadow-lg"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-accent hover:scale-110 transition-all duration-300 shadow-lg"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        <div
          className="border-t border-white/20 pt-8 text-center text-sm text-gray-200 animate-fade-in"
          style={{ animationDelay: "0.4s" }}
        >
          <p>&copy; 2025 E-Cell. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
