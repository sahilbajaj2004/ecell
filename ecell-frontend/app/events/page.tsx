"use client";

import { useEffect, useState } from "react";
import { Calendar, MapPin } from "lucide-react";
import { useSocket } from "@/hooks/useSocket";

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
      <section className="bg-primary text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Events
          </h1>
          <p className="text-lg text-gray-100 text-balance">
            Join us for workshops, networking sessions, and entrepreneurial
            events.
          </p>
        </div>
      </section>

      {/* Events List */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <p className="text-center text-muted">Loading events...</p>
          ) : events.length > 0 ? (
            <div className="space-y-8">
              {events.map((event) => (
                <div
                  key={event._id}
                  className="bg-white border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {event.image && (
                      <img
                        src={event.image || "/placeholder.svg"}
                        alt={event.title}
                        className="w-full h-64 md:h-auto object-cover"
                      />
                    )}
                    <div className="md:col-span-2 p-6 flex flex-col justify-between">
                      <div>
                        <h3 className="text-2xl font-bold mb-3 text-[#0f172a]">
                          {event.title}
                        </h3>
                        <p className="text-muted mb-4 text-[#0f172a]">
                          {event.description}
                        </p>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-[#0f172a]">
                          <Calendar size={18} className="text-primary" />
                          <span>
                            {new Date(event.date).toLocaleDateString("en-US", {
                              weekday: "long",
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </span>
                        </div>
                        {event.location && (
                          <div className="flex items-center gap-2 text-[#0f172a]">
                            <MapPin size={18} className="text-primary" />
                            <span>{event.location}</span>
                          </div>
                        )}
                        {event.registrationLink && (
                          <a
                            href={event.registrationLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block px-6 py-2 bg-accent text-[#0f172a] font-bold rounded-lg hover:bg-accent-light transition-colors"
                          >
                            Register Now
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted py-12">No events scheduled</p>
          )}
        </div>
      </section>
    </div>
  );
}
