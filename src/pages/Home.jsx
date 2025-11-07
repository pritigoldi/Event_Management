
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios.js';

export default function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/events');
        setEvents(data.events || []);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const featured = events.slice(0, 3);
  const upcoming = events.slice(0, 8);

  return (
    <div>
      <section className="relative text-white">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1515165562835-c3b8c9ee18b3')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
        <div className="relative max-w-6xl mx-auto px-4 py-20">
          <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow">Discover and manage events</h1>
          <p className="mt-4 text-white/90 max-w-2xl text-lg">Event Me helps you find upcoming events, register securely, and manage your registrations in one place.</p>
          <div className="mt-6 flex items-center gap-3">
            <Link to="/events" className="inline-block bg-white text-blue-700 px-5 py-2 rounded font-medium shadow hover:shadow-lg transition">Browse Events</Link>
            <a href="#featured" className="inline-block bg-blue-600/80 px-5 py-2 rounded font-medium hover:bg-blue-600 transition">Featured</a>
          </div>
        </div>
      </section>

      <section id="featured" className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-semibold mb-4">Featured</h2>
        {loading ? (
          <div>Loading...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featured.map((e) => (
              <Link key={e._id} to={`/events/${e._id}`} className="group block bg-white rounded shadow overflow-hidden hover:shadow-xl transition">
                {e.image && <img src={e.image} alt={e.title} className="w-full h-44 object-cover group-hover:scale-[1.02] transition" />}
                <div className="p-5">
                  <div className="text-lg font-semibold">{e.title}</div>
                  <div className="text-sm text-gray-600 mt-1">{new Date(e.date).toLocaleString()} · {e.location}</div>
                  <p className="mt-2 text-gray-700 line-clamp-3">{e.description}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-12">
        <h2 className="text-2xl font-semibold mb-4">Upcoming events</h2>
        {loading ? (
          <div>Loading...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {upcoming.map((e) => (
              <Link key={e._id} to={`/events/${e._id}`} className="group block bg-white rounded shadow p-4 hover:shadow-xl transition">
                <div className="font-medium group-hover:text-blue-700 transition">{e.title}</div>
                <div className="text-xs text-gray-600 mt-1">{new Date(e.date).toLocaleString()} · {e.location}</div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="text-sm text-gray-300">Popular Categories</div>
            <ul className="mt-3 space-y-2 text-gray-200">
              <li>Technology</li>
              <li>Business</li>
              <li>Design</li>
              <li>Education</li>
            </ul>
          </div>
          <div>
            <div className="text-sm text-gray-300">Why Event Me</div>
            <p className="mt-3 text-gray-200">Secure payments, email notifications, reminders, and an admin dashboard to manage everything.</p>
          </div>
          <div>
            <div className="text-sm text-gray-300">Get Started</div>
            <p className="mt-3 text-gray-200">Create an account and start discovering events tailored to your interests.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
