"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Lightbulb, Users, Rocket } from "lucide-react";
import { useEffect, useState } from "react";
import { useSocket } from "@/hooks/useSocket";

interface Event {
  _id: string;
  title: string;
  description: string;
  date: string;
  image?: string;
}

export default function Home() {
  const [events, setEvents] = useState<Event[]>([]);
  const socket = useSocket();

  useEffect(() => {
    fetchUpcomingEvents();
  }, []);

  useEffect(() => {
    if (!socket) return;

    socket.on("event-created", (newEvent) => {
      setEvents((prev) => [newEvent, ...prev].slice(0, 3));
    });

    socket.on("event-updated", (updatedEvent) => {
      setEvents((prev) =>
        prev.map((event) =>
          event._id === updatedEvent._id ? updatedEvent : event
        )
      );
    });

    socket.on("event-deleted", (eventId) => {
      setEvents((prev) => prev.filter((event) => event._id !== eventId));
    });

    return () => {
      socket.off("event-created");
      socket.off("event-updated");
      socket.off("event-deleted");
    };
  }, [socket]);

  const fetchUpcomingEvents = async () => {
    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
      const response = await fetch(`${apiUrl}/events`);
      const data = await response.json();
      setEvents(data.slice(0, 3));
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-light text-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
              Foster Innovation & Entrepreneurship
            </h1>
            <p className="text-lg md:text-xl text-gray-100 mb-8 max-w-2xl mx-auto text-balance">
              Join our vibrant community of innovators, entrepreneurs, and
              changemakers. Build your startup, learn from experts, and
              transform your ideas into reality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/events"
                className="px-8 py-3 bg-accent text-primary font-bold rounded-lg hover:bg-accent-light transition-colors inline-flex items-center justify-center gap-2"
              >
                Explore Events <ArrowRight size={20} />
              </Link>
              <Link
                href="/about"
                className="px-8 py-3 bg-white text-[#0f172a] font-bold rounded-lg hover:bg-gray-100 transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance">
            Why Join E-Cell?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-[#0f172a]">
            {[
              {
                icon: Lightbulb,
                title: "Innovative Ideas",
                description:
                  "Collaborate with like-minded individuals and turn your ideas into successful ventures.",
              },
              {
                icon: Users,
                title: "Expert Mentorship",
                description:
                  "Learn from experienced entrepreneurs and industry leaders through workshops and mentoring.",
              },
              {
                icon: Rocket,
                title: "Growth Opportunities",
                description:
                  "Access funding, networking events, and resources to accelerate your entrepreneurial journey.",
              },
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="p-8 bg-white border border-border rounded-lg hover:shadow-lg transition-shadow"
                >
                  <Icon className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 md:py-24 bg-gray-50 text-[#0f172a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-balance">
              Upcoming Events
            </h2>
            <Link
              href="/events"
              className="text-primary hover:text-primary-light font-bold flex items-center gap-2"
            >
              View All <ArrowRight size={20} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {events.length > 0 ? (
              events.map((event) => (
                <div
                  key={event._id}
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
                >
                  {event.image && (
                    <div className="w-full h-48 relative">
                      <Image
                        src={event.image || "/placeholder.svg"}
                        alt={event.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                    <p className="text-muted text-sm mb-4">
                      {event.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-primary font-bold">
                        {new Date(event.date).toLocaleDateString()}
                      </span>
                      <Link
                        href={`/events/${event._id}`}
                        className="text-accent hover:text-accent-light font-bold"
                      >
                        Learn More →
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-muted col-span-full text-center py-8">
                No upcoming events
              </p>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
            Ready to Start Your Entrepreneurial Journey?
          </h2>
          <p className="text-lg text-gray-100 mb-8 text-balance">
            Join hundreds of students building the future. Connect with mentors,
            access resources, and bring your ideas to life.
          </p>
          <Link
            href="/events"
            className="px-8 py-3 bg-accent text-primary font-bold rounded-lg hover:bg-accent-light transition-colors inline-block"
          >
            Get Started Today
          </Link>
        </div>
      </section>
    </div>
  );
}
