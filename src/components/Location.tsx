import { MapPin, Clock, Phone, Mail } from 'lucide-react';

export function Location() {
  const hours = [
    { day: 'Monday - Friday', time: '7:00 AM - 8:00 PM' },
    { day: 'Saturday', time: '8:00 AM - 9:00 PM' },
    { day: 'Sunday', time: '8:00 AM - 7:00 PM' }
  ];

  return (
    <section id="location" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-700 font-semibold text-sm uppercase tracking-wide">Visit Us</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-3 mb-4">Find Your Way to Great Coffee</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Located in the heart of downtown, we are easy to find and even easier to love.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-white p-3 rounded-lg shadow-sm">
                    <MapPin className="h-6 w-6 text-amber-700" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">Address</div>
                    <div className="text-gray-600">
                      123 Main Street<br />
                      Downtown District<br />
                      Your City, ST 12345
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-white p-3 rounded-lg shadow-sm">
                    <Phone className="h-6 w-6 text-amber-700" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">Phone</div>
                    <a href="tel:+15551234567" className="text-gray-600 hover:text-amber-700 transition">
                      (555) 123-4567
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-white p-3 rounded-lg shadow-sm">
                    <Mail className="h-6 w-6 text-amber-700" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">Email</div>
                    <a href="mailto:hello@artisanbrew.com" className="text-gray-600 hover:text-amber-700 transition">
                      hello@artisanbrew.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 rounded-2xl p-8 text-white">
              <div className="flex items-center space-x-3 mb-6">
                <Clock className="h-8 w-8 text-amber-400" />
                <h3 className="text-2xl font-bold">Opening Hours</h3>
              </div>

              <div className="space-y-4">
                {hours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center pb-4 border-b border-gray-700 last:border-0">
                    <span className="text-gray-300">{schedule.day}</span>
                    <span className="font-semibold text-amber-400">{schedule.time}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-gray-700">
                <p className="text-sm text-gray-400">
                  We are open every day of the week. Special hours may apply on holidays.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl h-full min-h-[600px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d-73.98731968482413!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Artisan Brew Coffee House Location"
              ></iframe>
            </div>

            <div className="absolute bottom-6 left-6 right-6 bg-white rounded-xl p-6 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-gray-900 text-lg">Easy Parking Available</div>
                  <div className="text-sm text-gray-600">Free parking for all customers</div>
                </div>
                <a
                  href="https://www.google.com/maps/dir//Times+Square"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-amber-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-amber-800 transition whitespace-nowrap"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
