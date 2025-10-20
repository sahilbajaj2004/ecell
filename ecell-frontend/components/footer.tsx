import Link from "next/link"
import { Mail, Linkedin, Twitter, Instagram } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-primary text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-4">E-Cell</h3>
            <p className="text-sm text-gray-200">Fostering innovation and entrepreneurship in our college community.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-accent transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-accent transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-accent transition-colors">
                  Blogs
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Mentorship
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Funding
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Workshops
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Network
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Connect</h4>
            <div className="flex gap-4">
              <a href="mailto:contact@ecell.com" className="hover:text-accent transition-colors">
                <Mail size={20} />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-400 pt-8 text-center text-sm text-gray-200">
          <p>&copy; 2025 E-Cell. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
