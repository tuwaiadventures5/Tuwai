import React, { useState } from 'react';
import { SectionHeader } from './SectionHeader';
import { Car, Plane, Home, Tent, Check, Calendar } from 'lucide-react';

export const SpecialOffers: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'bush' | 'dubai' | 'selfdrive' | 'elementaita'>('bush');

  const tabs = [
    { id: 'bush', label: 'Bush Holidays', icon: Tent },
    { id: 'dubai', label: 'Explore Dubai', icon: Plane },
    { id: 'selfdrive', label: 'Self-Drive Deals', icon: Car },
    { id: 'elementaita', label: 'Lake Elementaita', icon: Home },
  ];

  return (
    <section id="offers" className="py-20 bg-orange-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Seasonal Offers" subtitle="X-Mas & New Year 2025/2026" />

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/30'
                  : 'bg-white text-gray-600 hover:bg-orange-100 hover:text-orange-600'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-orange-100 min-h-[500px]">
          
          {/* BUSH HOLIDAYS */}
          {activeTab === 'bush' && (
            <div className="p-6 md:p-10 animate-fade-in">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-orange-700">X-MAS & NEW YEAR BUSH HOLIDAYS</h3>
                <p className="text-gray-500 mt-2">Group Departure Dates: <span className="font-semibold text-orange-600">X-Mas (24-26 Dec 2025)</span> | <span className="font-semibold text-orange-600">New Year (31 Dec - 2 Jan 2026)</span></p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <PricingTable 
                  title="Masai Mara" 
                  headers={['Hotel', 'Van', 'Land Cruiser']}
                  rows={[
                    ['Rhino Tourist Camp', 'KES 19,500', 'KES 21,500'],
                    ['Ol Moran Camp', 'KES 27,500', 'KES 29,500'],
                    ['Mara Ndovu Lodge', 'KES 31,500', 'KES 34,500'],
                    ['Enkorok Mara Camp', 'KES 42,000', 'KES 44,000'],
                    ['Mara Sopa Lodge', 'KES 44,000', 'KES 46,000'],
                    ['Ashnil Mara Camp', 'KES 47,000', 'KES 52,000'],
                    ['Serenity Mara Legends', 'KES 55,000', 'KES 60,000'],
                    ['Sarova Mara Camp', 'KES 63,000', 'KES 68,000'],
                  ]}
                />
                
                <div className="space-y-8">
                  <PricingTable 
                    title="Samburu" 
                    headers={['Hotel', 'Van', 'Land Cruiser']}
                    rows={[
                      ['Samburu Sopa Lodge', 'KES 34,500', 'KES 39,000'],
                      ['Ashnil Samburu Camp', 'KES 41,000', 'KES 46,000'],
                      ['Sarova Shaba Lodge', 'KES 43,000', 'KES 48,000'],
                    ]}
                  />
                   <PricingTable 
                    title="Tsavo" 
                    headers={['Hotel', 'Van', 'Land Cruiser']}
                    rows={[
                      ['Ashnil Aruba Lodge', 'KES 38,000', 'KES 43,000'],
                      ['Ngulia Safari Lodge', 'KES 42,000', 'KES 47,000'],
                      ['Voi Safari Lodge', 'KES 42,000', 'KES 47,000'],
                      ['Taita Hills Safari Lodge', 'KES 42,000', 'KES 47,000'],
                      ['Salt Lick Safari Lodge', 'KES 45,000', 'KES 50,000'],
                      ['Serena Kilaguni Lodge', 'KES 58,000', 'KES 63,000'],
                    ]}
                  />
                </div>
                
                 <div className="lg:col-span-2">
                   <PricingTable 
                    title="Amboseli National Park" 
                    headers={['Hotel', 'Van', 'Land Cruiser']}
                    rows={[
                      ['AA Lodge Amboseli', 'KES 41,000', 'KES 46,000'],
                      ['Amboseli Sopa Lodge', 'KES 37,000', 'KES 42,000'],
                      ['Ol Tukai Lodge', 'KES 48,000', 'KES 53,000'],
                      ['Amboseli Serena Lodge', 'KES 57,000', 'KES 62,000'],
                    ]}
                  />
                 </div>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 bg-orange-50 p-6 rounded-xl">
                 <div>
                   <h4 className="font-bold text-orange-800 mb-2">Rates Inclusive of:</h4>
                   <ul className="space-y-1 text-sm text-gray-700">
                     <li className="flex items-center gap-2"><Check className="w-4 h-4 text-orange-500"/> Transport in Land Cruiser/Tour Van</li>
                     <li className="flex items-center gap-2"><Check className="w-4 h-4 text-orange-500"/> Professional Tour Guide</li>
                     <li className="flex items-center gap-2"><Check className="w-4 h-4 text-orange-500"/> 2 Nights' Accommodation</li>
                     <li className="flex items-center gap-2"><Check className="w-4 h-4 text-orange-500"/> Meals on full board</li>
                     <li className="flex items-center gap-2"><Check className="w-4 h-4 text-orange-500"/> Unlimited game drives</li>
                   </ul>
                 </div>
                 <div>
                   <h4 className="font-bold text-orange-800 mb-2">Rates Exclusive of:</h4>
                   <ul className="space-y-1 text-sm text-gray-700">
                     <li className="flex items-center gap-2 text-red-500"><XIcon /> Park Fees</li>
                     <li className="flex items-center gap-2 text-red-500"><XIcon /> Drinks</li>
                     <li className="flex items-center gap-2 text-red-500"><XIcon /> Tips</li>
                   </ul>
                 </div>
              </div>
            </div>
          )}

          {/* DUBAI */}
          {activeTab === 'dubai' && (
            <div className="p-6 md:p-10 animate-fade-in bg-gradient-to-b from-blue-50 to-white">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-1 w-full">
                   <h3 className="text-3xl font-bold text-blue-900 mb-2">EXPLORE DUBAI</h3>
                   <span className="bg-orange-500 text-white px-3 py-1 text-sm font-bold rounded mb-4 inline-block">6 DAYS DAZZLING HOLIDAY</span>
                   <div className="flex items-center gap-4 mb-6 text-sm text-gray-600 bg-white p-4 rounded-lg shadow-sm border border-blue-100">
                     <Calendar className="w-5 h-5 text-orange-500" />
                     <div>
                       <p><span className="font-bold">Departure:</span> 23rd Dec 2025</p>
                       <p><span className="font-bold">Return:</span> 28th Dec 2025</p>
                     </div>
                   </div>

                   <PricingTable 
                    title="Dubai Hotel Packages" 
                    headers={['Hotel', 'Air Arabia', 'Emirates/KQ']}
                    rows={[
                      ['Howard Johnson Plaza', 'USD 1380', 'USD 1550'],
                      ['Jumeirah Ratana', 'USD 1400', 'USD 1580'],
                      ['Hyatt Place Dubai AI Rigga', 'USD 1420', 'USD 1600'],
                      ['Copthorne Deira Hotel', 'USD 1450', 'USD 1630'],
                      ['Aloft Dubai Airport', 'USD 1500', 'USD 1680'],
                    ]}
                  />
                </div>
                
                <div className="flex-1 w-full bg-white p-6 rounded-2xl shadow-lg border-t-4 border-orange-500">
                  <h4 className="font-bold text-xl text-gray-900 mb-4">Package Includes:</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                     {[
                       'Return flight tickets from Nairobi and back',
                       'Return Airport Transfers on private basis',
                       '5 Nights hotel Accommodation in a 4-star hotel',
                       'Daily hotel breakfast',
                       'All Taxes & VAT including TOURISM DIRHAM Tax',
                       'Half Day Dubai City Tour',
                       'Desert Safari with BBQ Dinner',
                       'Dubai Marina Cruise Dinner',
                       'Miracle Garden Tickets',
                       'Global Village Tickets'
                     ].map((item, i) => (
                       <li key={i} className="flex items-start gap-2">
                         <Check className="w-4 h-4 text-green-500 mt-0.5 shrink-0" /> {item}
                       </li>
                     ))}
                  </ul>
                  <div className="mt-6 pt-6 border-t border-gray-100 text-xs text-gray-500">
                    <p className="font-bold text-gray-700">NOTE:</p>
                    <ul className="list-disc pl-4 space-y-1 mt-1">
                      <li>Rates are per person sharing a room.</li>
                      <li>Rooms and flight are subject to availability</li>
                      <li>UAE Tourist visa @ USD 110</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SELF DRIVE */}
          {activeTab === 'selfdrive' && (
             <div className="p-6 md:p-10 animate-fade-in">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-teal-800">SELF-DRIVE DEALS</h3>
                  <p className="text-gray-500">Accommodation per night per person sharing</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <PricingTable 
                    title="Cabins" 
                    headers={['Property', 'Price']}
                    rows={[
                      ['Raven Wood Escapes Tigoni', 'KSH 7,600'],
                      ['Ole Lukurruki Narumoru', 'KSH 7,600'],
                      ['Olelek Ranch Kajiado', 'KSH 7,000'],
                      ['Olsotowa House Kajiado', 'KSH 13,000'],
                      ['Zereniti House Red Hill', 'KSH 7,500'],
                    ]}
                  />
                  <PricingTable 
                    title="Elementaita" 
                    headers={['Property', 'Price']}
                    rows={[
                      ['Pelican Lodge', 'KSH 7,750'],
                      ['Lake Elementaita Manor', 'KSH 9,000'],
                      ['Lake Elementaita Mountain Lodge', 'KSH 13,750'],
                    ]}
                  />
                </div>

                <div className="mt-8 bg-teal-50 p-6 rounded-xl flex items-center justify-center gap-8 flex-wrap">
                   <div className="text-center px-4">
                     <span className="block font-bold text-teal-800 mb-1">Full Board Meals</span>
                     <span className="text-xs text-teal-600">Included</span>
                   </div>
                   <div className="w-px h-8 bg-teal-200"></div>
                   <div className="text-center px-4">
                     <span className="block font-bold text-teal-800 mb-1">Hotel Facilities</span>
                     <span className="text-xs text-teal-600">Full Access</span>
                   </div>
                   <div className="w-px h-8 bg-teal-200"></div>
                   <div className="text-center px-4">
                     <span className="block font-bold text-teal-800 mb-1">Free Room Decor</span>
                     <span className="text-xs text-teal-600">For Couples</span>
                   </div>
                </div>
             </div>
          )}

          {/* ELEMENTAITA */}
          {activeTab === 'elementaita' && (
             <div className="p-6 md:p-10 animate-fade-in">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-orange-700">LAKE ELEMENTAITA</h3>
                  <p className="text-gray-500 font-medium">X-MAS & NEW YEAR OFFERS (21st Dec - 5th Jan 2026)</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                   <div className="lg:col-span-2">
                      <PricingTable 
                        title="Holiday Rates" 
                        headers={['Hotel', 'Price (Adult/Sharing)']}
                        rows={[
                          ['Pelican Lodge', 'KES 8,750'],
                          ['Sentrim Elementaita', 'KES 11,000'],
                          ['Jacaranda Lake Elementaita', 'KES 11,500'],
                          ['Sirville Lodge', 'KES 12,000'],
                          ['Lake Elementaita Mountain Lodge', 'KES 16,000'],
                          ['Serena Elementaita Camp', 'KES 27,000'],
                        ]}
                      />
                   </div>
                   
                   <div className="space-y-6">
                      <div className="bg-orange-50 p-6 rounded-xl border border-orange-100">
                        <h4 className="font-bold text-orange-900 mb-3">Package Includes</h4>
                        <ul className="space-y-2 text-sm text-gray-700">
                          <li>• Accommodation per night</li>
                          <li>• Full Board Meals</li>
                          <li>• Use of Hotel Facilities</li>
                          <li>• Transfer Available on Request</li>
                        </ul>
                      </div>
                      
                      <div className="bg-teal-50 p-6 rounded-xl border border-teal-100">
                        <h4 className="font-bold text-teal-900 mb-3">Tours & Activities</h4>
                        <ul className="space-y-2 text-sm text-gray-700">
                          <li>• Visit Hells Gate National Park</li>
                          <li>• Lake Elementaita Hot Spring</li>
                          <li>• Game Drives at Soysambu Conservancy</li>
                        </ul>
                      </div>
                   </div>
                </div>
             </div>
          )}

        </div>
      </div>
    </section>
  );
};

const PricingTable = ({ title, headers, rows }: { title: string, headers: string[], rows: string[][] }) => (
  <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
    <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 font-bold text-gray-800">
      {title}
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead className="text-xs text-gray-500 uppercase bg-gray-50/50">
          <tr>
            {headers.map((h, i) => (
              <th key={i} className="px-4 py-3 font-medium">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b last:border-0 hover:bg-orange-50/30 transition-colors">
              {row.map((cell, j) => (
                <td key={j} className={`px-4 py-3 ${j === 0 ? 'font-medium text-gray-900' : 'text-gray-600'}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const XIcon = () => (
  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
);
