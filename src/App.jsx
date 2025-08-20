import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Plane, Building2, Package, Star } from 'lucide-react';

export default function App() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white text-slate-800 font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/80 border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-emerald-400 flex items-center justify-center text-white font-bold text-lg shadow-md">R</div>
            <span className="font-bold text-lg tracking-tight">Rainbow Travel Ltd</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#services" className="hover:text-emerald-700 transition">Services</a>
            <a href="#booking" className="hover:text-emerald-700 transition">Book</a>
            <a href="#testimonials" className="hover:text-emerald-700 transition">Reviews</a>
            <a href="#contact" className="hover:text-emerald-700 transition">Contact</a>
          </nav>
          <a href="#booking" className="ml-3 btn btn-primary">Book Now</a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-r from-emerald-700 to-emerald-500 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-32 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-lg">
              Your Journey, <span className="text-amber-300">Our Priority</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-emerald-100">
              Airport transfers, local trips, and corporate travel — reliable, comfortable, and always on time.
            </p>
            <div className="mt-8 flex gap-4">
              <a href="#booking" className="btn btn-primary">Get a Quote</a>
              <a href="#services" className="btn btn-outline">Our Services</a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.3 }}>
            <img src="https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=80" alt="Car Service" className="rounded-3xl shadow-2xl" />
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Plane, title: "Airport Transfers", text: "Stress-free rides to Heathrow, Luton, Stansted, Gatwick & London City." },
            { icon: Building2, title: "Corporate Travel", text: "Priority booking, invoicing, and executive comfort for professionals." },
            { icon: Package, title: "Courier Service", text: "Secure, same-day parcel delivery with real-time tracking." },
          ].map(({icon:Icon,title,text},i)=> (
            <div key={i} className="card p-6 hover:shadow-lg transition">
              <div className="flex items-center gap-4 mb-2">
                <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center">
                  <Icon className="h-6 w-6 text-emerald-700"/>
                </div>
                <div className="text-lg font-semibold">{title}</div>
              </div>
              <p className="text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Booking */}
      <section id="booking" className="bg-emerald-50 py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-8">Book Your Journey</h2>
          <div className="card p-8">
            {!submitted ? (
              <form className="grid gap-4" onSubmit={onSubmit}>
                <div className="grid md:grid-cols-2 gap-4">
                  <input required placeholder="Full Name" className="w-full rounded-xl border border-slate-300 px-4 py-3" />
                  <input required placeholder="Phone" className="w-full rounded-xl border border-slate-300 px-4 py-3" />
                </div>
                <input required placeholder="Email" type="email" className="w-full rounded-xl border border-slate-300 px-4 py-3" />
                <div className="grid md:grid-cols-2 gap-4">
                  <input required placeholder="Pickup Location" className="w-full rounded-xl border border-slate-300 px-4 py-3" />
                  <input required placeholder="Drop-off Location" className="w-full rounded-xl border border-slate-300 px-4 py-3" />
                </div>
                <textarea placeholder="Notes (flight no., luggage, etc.)" className="w-full rounded-xl border border-slate-300 px-4 py-3 min-h-[120px]" />
                <button type="submit" className="btn btn-primary mt-2">Request Quote</button>
              </form>
            ) : (
              <div className="text-center py-12">
                <Star className="h-10 w-10 text-amber-400 mx-auto" />
                <h3 className="mt-4 font-bold text-lg">Thank you!</h3>
                <p className="text-slate-600">Your booking request has been received. We'll be in touch soon.</p>
                <button className="btn btn-primary mt-6" onClick={()=>setSubmitted(false)}>New Request</button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">What Customers Say</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {["On time for a 4am Heathrow run — fantastic service!","Spotless minibus and smooth ride for our group.","Same-day courier was quick and secure — highly recommend!"].map((text, i) => (
            <div key={i} className="card p-6">
              <div className="text-amber-400 text-lg mb-2">★★★★★</div>
              <p className="text-slate-700">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-emerald-600 text-white py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
            <p className="mb-4">Call us, email us, or drop by — we’re here 24/7.</p>
            <ul className="space-y-3 text-lg">
              <li className="flex items-center gap-3"><Phone className="h-5 w-5"/> 01727 000000</li>
              <li className="flex items-center gap-3"><Mail className="h-5 w-5"/> bookings@rainbowtravelltd.co.uk</li>
              <li className="flex items-center gap-3"><MapPin className="h-5 w-5"/> St Albans, Hertfordshire</li>
            </ul>
          </div>
          <img src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=700&q=80" alt="Contact" className="rounded-3xl shadow-xl" />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t py-6">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Rainbow Travel Ltd. All rights reserved.</p>
          <div className="flex gap-6 mt-3 md:mt-0">
            <a href="#services" className="hover:text-slate-700">Services</a>
            <a href="#booking" className="hover:text-slate-700">Book</a>
            <a href="#contact" className="hover:text-slate-700">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
