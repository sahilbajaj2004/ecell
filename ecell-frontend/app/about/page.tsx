"use client";

import Image from "next/image";

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-primary text-white py-16 md:py-24 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-float"></div>
          <div
            className="absolute bottom-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float"
            style={{ animationDelay: "1.5s" }}
          ></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance animate-fade-in">
            About E-Cell
          </h1>
          <p
            className="text-lg text-gray-100 max-w-2xl text-balance animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            Empowering the next generation of entrepreneurs and innovators.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="animate-slide-in-left">
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-muted text-lg leading-relaxed">
                To foster a culture of entrepreneurship and innovation among
                students by providing mentorship, resources, and opportunities
                to transform ideas into successful ventures.
              </p>
            </div>
            <div className="animate-slide-in-right">
              <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
              <p className="text-muted text-lg leading-relaxed">
                To create a thriving ecosystem where young entrepreneurs can
                collaborate, learn, and build sustainable businesses that create
                positive impact in society.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24 bg-gray-50 text-[#0f172a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance animate-fade-in">
            Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                name: "Founder & President",
                role: "Leadership",
                image: "/team/founder.jpg",
              },
              {
                name: "Vice President",
                role: "Operations",
                image: "/team/vp.jpg",
              },
              {
                name: "Event Manager",
                role: "Events",
                image: "/team/event-manager.jpg",
              },
              {
                name: "Content Lead",
                role: "Communications",
                image: "/team/content-lead.jpg",
              },
            ].map((member, index) => (
              <div
                key={index}
                className="text-center animate-scale-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative group">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={96}
                    height={96}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <h3 className="font-bold text-lg">{member.name}</h3>
                <p className="text-muted text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance animate-fade-in">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Innovation",
                description:
                  "We embrace creative thinking and novel solutions.",
              },
              {
                title: "Collaboration",
                description:
                  "We believe in the power of teamwork and community.",
              },
              {
                title: "Excellence",
                description:
                  "We strive for the highest standards in everything we do.",
              },
            ].map((value, index) => (
              <div
                key={index}
                className="p-8 bg-gradient-to-br from-primary to-primary-light text-white rounded-lg card-hover animate-scale-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <h3 className="text-2xl font-bold mb-3">{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
