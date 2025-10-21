"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, MapPin } from "lucide-react";

interface Event {
  _id: string;
  title: string;
  description: string;
  date: string;
  location?: string;
  image?: string;
  registrationLink?: string;
}

export default function EventDetail() {
  const params = useParams();
  const eventId = params.id as string;
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/events/${eventId}`
        );
        const data = await response.json();
        setEvent(data);
      } catch (error) {
        console.error("Error fetching event:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [eventId]);

  if (loading)
    return <div className="text-center py-12 text-[#0f172a]">Loading...</div>;
  if (!event)
    return (
      <div className="text-center py-12 text-[#0f172a]">Event not found</div>
    );

  return (
    <div>
      {/* Hero */}
      <section className="bg-primary text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/events"
            className="flex items-center gap-2 text-gray-200 hover:text-white mb-4"
          >
            <ArrowLeft size={20} /> Back to Events
          </Link>
          <h1 className="text-3xl md:text-5xl font-bold text-balance">
            {event.title}
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              {event.image && (
                <img
                  src={event.image || "/placeholder.svg"}
                  alt={event.title}
                  className="w-full h-96 object-cover rounded-lg mb-8"
                />
              )}

              <div className="prose prose-lg max-w-none">
                <p className="text-lg leading-relaxed text-foreground">
                  {event.description}
                </p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="bg-gray-50 p-6 rounded-lg h-fit text-[#0f172a]">
              <h3 className="text-xl font-bold mb-6">Event Details</h3>

              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted mb-1">Date & Time</p>
                  <div className="flex items-start gap-2">
                    <Calendar
                      size={20}
                      className="text-primary mt-1 flex-shrink-0"
                    />
                    <div>
                      <p className="font-bold">
                        {new Date(event.date).toLocaleDateString("en-US", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                      <p className="text-sm text-muted">
                        {new Date(event.date).toLocaleTimeString("en-US", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                </div>

                {event.location && (
                  <div>
                    <p className="text-sm text-muted mb-1">Location</p>
                    <div className="flex items-start gap-2">
                      <MapPin
                        size={20}
                        className="text-primary mt-1 flex-shrink-0"
                      />
                      <p className="font-bold">{event.location}</p>
                    </div>
                  </div>
                )}

                {event.registrationLink && (
                  <a
                    href={event.registrationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full block px-6 py-3 bg-accent text-[#0f172a] font-bold rounded-lg hover:bg-accent-light transition-colors text-center mt-6"
                  >
                    Register Now
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Don&apos;t miss this event!
          </h2>
          <p className="text-gray-100 mb-6">
            Join us and be part of the entrepreneurial community.
          </p>
          {event.registrationLink && (
            <a
              href={event.registrationLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0f172a] inline-block px-8 py-3 bg-accent text-primary font-bold rounded-lg hover:bg-accent-light transition-colors"
            >
              Register Now
            </a>
          )}
        </div>
      </section>
    </div>
  );
}
