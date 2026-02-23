import { ArrowRight } from 'lucide-react';

export function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToMenu = () => {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative pt-16 min-h-screen flex items-center">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-block px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-medium">
              Locally Roasted Since 2018
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Where Every Cup Tells a <span className="text-amber-700">Story</span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed">
              Experience artisanal coffee crafted with passion. From bean to cup, we bring you the finest coffee experience in town.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToMenu}
                className="px-8 py-4 bg-amber-700 text-white rounded-lg font-semibold hover:bg-amber-800 transition flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
              >
                <span>View Menu</span>
                <ArrowRight className="h-5 w-5" />
              </button>

              <button
                onClick={scrollToContact}
                className="px-8 py-4 bg-white text-amber-700 border-2 border-amber-700 rounded-lg font-semibold hover:bg-amber-50 transition"
              >
                Visit Us Today
              </button>
            </div>

            <div className="flex items-center space-x-8 pt-4">
              <div>
                <div className="text-3xl font-bold text-amber-700">500+</div>
                <div className="text-sm text-gray-600">Happy Customers</div>
              </div>
              <div className="h-12 w-px bg-gray-300"></div>
              <div>
                <div className="text-3xl font-bold text-amber-700">4.9</div>
                <div className="text-sm text-gray-600">Average Rating</div>
              </div>
              <div className="h-12 w-px bg-gray-300"></div>
              <div>
                <div className="text-3xl font-bold text-amber-700">30+</div>
                <div className="text-sm text-gray-600">Coffee Varieties</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Artisan coffee being poured"
                className="w-full h-[600px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl">
              <div className="flex items-center space-x-4">
                <div className="bg-amber-100 p-3 rounded-full">
                  <img
                    src="https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg?auto=compress&cs=tinysrgb&w=100"
                    alt="Coffee beans"
                    className="w-12 h-12 rounded-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">100% Organic</div>
                  <div className="text-sm text-gray-600">Ethically Sourced</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
