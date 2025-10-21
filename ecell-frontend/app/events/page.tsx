"use client";

import { useEffect, useState } from "react";
import { Calendar, MapPin } from "lucide-react";
import { useSocket } from "@/hooks/useSocket";
import Image from "next/image";

interface Event {
  _id: string;
  title: string;
  description: string;
  date: string;
  location?: string;
  image?: string;
  registrationLink?: string;
}

export default function Events() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const socket = useSocket();

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    if (!socket) return;

    socket.on("event-created", (newEvent) => {
      setEvents((prev) =>
        [...prev, newEvent].sort(
          (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
        )
      );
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

  const fetchEvents = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/events");
      const data = await response.json();
      setEvents(data);
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-[#0f172a] text-white py-16 md:py-24 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-20 w-72 h-72 bg-white rounded-full filter blur-3xl animate-float"></div>
          <div
            className="absolute bottom-10 right-20 w-96 h-96 bg-white rounded-full filter blur-3xl animate-float"
            style={{ animationDelay: "1.5s" }}
          ></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance animate-fade-in">
            Events
          </h1>
          <p
            className="text-lg md:text-xl text-gray-100 text-balance animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            Join us for workshops, networking sessions, and entrepreneurial
            events.
          </p>
        </div>
      </section>

      {/* Events List */}
      <section className="py-16 md:py-24 bg-[#0f172a] from-gray-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="space-y-8">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-white border border-border rounded-2xl overflow-hidden animate-pulse"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="w-full h-64 md:h-80 bg-gray-200 shimmer"></div>
                    <div className="md:col-span-2 p-6 space-y-4">
                      <div className="h-8 bg-gray-200 rounded shimmer w-3/4"></div>
                      <div className="h-4 bg-gray-200 rounded shimmer"></div>
                      <div className="h-4 bg-gray-200 rounded shimmer w-5/6"></div>
                      <div className="space-y-2 pt-4">
                        <div className="h-5 bg-gray-200 rounded shimmer w-1/2"></div>
                        <div className="h-5 bg-gray-200 rounded shimmer w-1/3"></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : events.length > 0 ? (
            <div className="space-y-8">
              {events.map((event, index) => (
                <div
                  key={event._id}
                  className="group bg-white border border-border rounded-2xl overflow-hidden card-hover animate-scale-up shadow-lg"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
                    {event.image && (
                      <div className="relative image-zoom-container h-64 md:h-auto">
                        <Image
                          src={event.image || "/placeholder.svg"}
                          alt={event.title}
                          fill
                          className="object-cover image-zoom"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                          <p className="text-xs font-bold text-[#0f172a] uppercase">
                            Event
                          </p>
                        </div>
                      </div>
                    )}
                    <div className="md:col-span-2 p-8 flex flex-col justify-between">
                      <div>
                        <h3 className="text-2xl md:text-3xl font-bold mb-4 text-[#0f172a] group-hover:text-primary transition-colors">
                          {event.title}
                        </h3>
                        <p className="text-muted mb-6 text-[#0f172a] leading-relaxed">
                          {event.description}
                        </p>
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center gap-3 text-[#0f172a]">
                          <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center group-hover:bg-purple-100 transition-colors">
                            <Calendar size={20} className="text-primary" />
                          </div>
                          <div>
                            <p className="text-xs text-muted uppercase font-semibold">
                              Date & Time
                            </p>
                            <p className="font-medium">
                              {new Date(event.date).toLocaleDateString(
                                "en-US",
                                {
                                  weekday: "long",
                                  year: "numeric",
                                  month: "long",
                                  day: "numeric",
                                }
                              )}
                            </p>
                          </div>
                        </div>
                        {event.location && (
                          <div className="flex items-center gap-3 text-[#0f172a]">
                            <div className="w-10 h-10 bg-cyan-50 rounded-lg flex items-center justify-center group-hover:bg-cyan-100 transition-colors">
                              <MapPin size={20} className="text-secondary" />
                            </div>
                            <div>
                              <p className="text-xs text-muted uppercase font-semibold">
                                Location
                              </p>
                              <p className="font-medium">{event.location}</p>
                            </div>
                          </div>
                        )}
                        {event.registrationLink && (
                          <div className="pt-4">
                            <a
                              href={event.registrationLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-[#0f172a] btn-interactive inline-flex items-center gap-2 px-8 py-3 bg-accent text-primary font-bold rounded-xl hover:shadow-xl transition-all shadow-lg"
                            >
                              Register Now
                              <svg
                                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                                />
                              </svg>
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 animate-fade-in">
              <div className="w-24 h-24 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg animate-float">
                <Calendar className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[#0f172a]">
                No Events Scheduled
              </h3>
              <p className="text-muted text-lg">
                Check back soon for upcoming events and workshops!
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
