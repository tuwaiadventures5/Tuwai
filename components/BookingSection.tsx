import React, { useState } from 'react';
import { Calendar, MapPin, Users, Clock, Sparkles, CheckCircle, Loader2, Compass, X } from 'lucide-react';
import { Button } from './Button';
import { generateItinerary } from '../services/geminiService';
import { TripDetails, GeneratedItinerary } from '../types';
import { SectionHeader } from './SectionHeader';

export const BookingSection: React.FC = () => {
  const [details, setDetails] = useState<TripDetails>({
    destination: '',
    travelDate: '',
    days: 5,
    travelers: 2,
  });

  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState<GeneratedItinerary | null>(null);
  const [showBookingForm, setShowBookingForm] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!details.destination || !details.travelDate) return;

    setLoading(true);
    setItinerary(null);
    setShowBookingForm(false);
    try {
      const result = await generateItinerary(details);
      setItinerary(result);
    } catch (error) {
      console.error(error);
      alert('Failed to generate itinerary. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="booking" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Design Your Journey" subtitle="AI-Powered Planner" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Form Section */}
          <div className="lg:col-span-4 bg-white p-8 rounded-2xl shadow-xl border border-gray-100 sticky top-24">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-orange-500" />
              Tell us your plans
            </h3>
            
            <form onSubmit={handleGenerate} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Destination</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Maasai Mara, Dubai, Cairo"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                    value={details.destination}
                    onChange={(e) => setDetails({ ...details, destination: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Travel Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                  <input
                    type="date"
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none"
                    value={details.travelDate}
                    onChange={(e) => setDetails({ ...details, travelDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Duration (Days)</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      min="1"
                      max="30"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none"
                      value={details.days}
                      onChange={(e) => setDetails({ ...details, days: parseInt(e.target.value) })}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Travelers</label>
                  <div className="relative">
                    <Users className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      min="1"
                      max="20"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 outline-none"
                      value={details.travelers}
                      onChange={(e) => setDetails({ ...details, travelers: parseInt(e.target.value) })}
                    />
                  </div>
                </div>
              </div>

              <Button 
                type="submit" 
                fullWidth 
                variant="primary" 
                disabled={loading}
                className="flex justify-center items-center gap-2"
              >
                {loading ? <><Loader2 className="animate-spin w-5 h-5" /> Generating...</> : 'Create Itinerary'}
              </Button>
            </form>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-8 min-h-[400px]">
            {loading ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-4">
                <Loader2 className="w-16 h-16 text-teal-600 animate-spin" />
                <p className="text-lg animate-pulse">Our AI is crafting your perfect adventure...</p>
              </div>
            ) : itinerary ? (
              <div className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-200 animate-fade-in relative">
                {/* Itinerary Header */}
                <div className="bg-teal-700 p-8 text-white relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-8 opacity-10">
                     <Compass className="w-32 h-32" />
                   </div>
                   <h3 className="text-3xl font-bold mb-2">{itinerary.tripTitle}</h3>
                   <p className="text-teal-100 max-w-2xl">{itinerary.overview}</p>
                   
                   <div className="mt-6 flex flex-wrap gap-4">
                      <div className="bg-teal-800/50 backdrop-blur px-4 py-2 rounded-lg border border-teal-500/30">
                        <span className="text-xs text-teal-200 uppercase block">Est. Price / Person</span>
                        <span className="text-xl font-bold text-yellow-400">${itinerary.priceEstimateUSD}</span>
                      </div>
                      <div className="bg-teal-800/50 backdrop-blur px-4 py-2 rounded-lg border border-teal-500/30">
                        <span className="text-xs text-teal-200 uppercase block">Accommodation</span>
                        <span className="text-xl font-bold">{itinerary.hotelRecommendation}</span>
                      </div>
                   </div>
                </div>

                {/* Day by Day */}
                <div className="p-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-6">Your Daily Schedule</h4>
                  <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                    {itinerary.schedule.map((day) => (
                      <div key={day.day} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 group-[.is-active]:bg-orange-500 text-slate-500 group-[.is-active]:text-emerald-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                           <span className="font-bold">{day.day}</span>
                        </div>
                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                          <div className="flex items-center justify-between space-x-2 mb-1">
                            <div className="font-bold text-slate-900">{day.title}</div>
                          </div>
                          <div className="text-slate-500 text-sm">{day.description}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Inclusions */}
                  <div className="mt-8 p-6 bg-teal-50 rounded-xl border border-teal-100">
                    <h5 className="font-bold text-teal-900 mb-3">Included in this package:</h5>
                    <div className="flex flex-wrap gap-3">
                      {itinerary.inclusions.map((inc, i) => (
                        <span key={i} className="flex items-center text-sm text-teal-700 bg-white px-3 py-1 rounded-full border border-teal-200 shadow-sm">
                          <CheckCircle className="w-3 h-3 mr-2 text-teal-500" />
                          {inc}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8">
                     {!showBookingForm ? (
                       <div className="flex justify-end">
                         <Button variant="secondary" className="px-10" onClick={() => setShowBookingForm(true)}>
                           Proceed to Book
                         </Button>
                       </div>
                     ) : (
                       <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 animate-fade-in-up">
                         <div className="flex justify-between items-center mb-4">
                           <h4 className="font-bold text-lg text-orange-900">Confirm Your Booking Request</h4>
                           <button onClick={() => setShowBookingForm(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5"/></button>
                         </div>
                         <form action="https://formspree.io/f/manrrpvv" method="POST" className="space-y-4">
                            {/* Hidden Fields to send trip details */}
                            <input type="hidden" name="trip_destination" value={details.destination} />
                            <input type="hidden" name="trip_date" value={details.travelDate} />
                            <input type="hidden" name="trip_duration" value={`${details.days} Days`} />
                            <input type="hidden" name="travelers" value={details.travelers} />
                            <input type="hidden" name="estimated_price" value={`USD ${itinerary.priceEstimateUSD}`} />
                            <input type="hidden" name="itinerary_title" value={itinerary.tripTitle} />
                            <input type="hidden" name="hotel" value={itinerary.hotelRecommendation} />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <input type="text" name="name" required placeholder="Full Name" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 outline-none" />
                              <input type="email" name="email" required placeholder="Email Address" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 outline-none" />
                            </div>
                            <input type="tel" name="phone" placeholder="Phone Number" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 outline-none" />
                            
                            <Button type="submit" fullWidth variant="primary" className="bg-orange-600 hover:bg-orange-700">
                              Submit Booking Request
                            </Button>
                            <p className="text-xs text-center text-gray-500 mt-2">Our agents will contact you shortly to finalize details and payment.</p>
                         </form>
                       </div>
                     )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center bg-teal-50 rounded-2xl border-2 border-dashed border-teal-200 p-12 text-center">
                <MapPin className="w-16 h-16 text-teal-300 mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">Ready for an Adventure?</h3>
                <p className="text-gray-500 max-w-md">
                  Enter your dream destination and details on the left, and let our AI create a custom itinerary just for you.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};