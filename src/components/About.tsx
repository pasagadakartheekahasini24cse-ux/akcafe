import { Award, Heart, Leaf, Users } from 'lucide-react';

export function About() {
  const features = [
    {
      icon: Leaf,
      title: 'Sustainable Sourcing',
      description: 'We partner with ethical farms to bring you the finest organic coffee beans.'
    },
    {
      icon: Award,
      title: 'Award Winning',
      description: 'Recognized as the Best Local Coffee Shop 2023 by the City Food Awards.'
    },
    {
      icon: Heart,
      title: 'Made with Love',
      description: 'Every cup is crafted by our skilled baristas who are passionate about coffee.'
    },
    {
      icon: Users,
      title: 'Community Focused',
      description: 'We are more than a café - we are a gathering place for our community.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/2074130/pexels-photo-2074130.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Barista at work"
                className="rounded-2xl shadow-lg h-64 object-cover"
              />
              <img
                src="https://images.pexels.com/photos/1936086/pexels-photo-1936086.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Coffee shop interior"
                className="rounded-2xl shadow-lg h-64 object-cover mt-8"
              />
              <img
                src="https://images.pexels.com/photos/1833399/pexels-photo-1833399.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Fresh coffee beans"
                className="rounded-2xl shadow-lg h-64 object-cover -mt-8"
              />
              <img
                src="https://images.pexels.com/photos/6347888/pexels-photo-6347888.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Latte art"
                className="rounded-2xl shadow-lg h-64 object-cover"
              />
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <span className="text-amber-700 font-semibold text-sm uppercase tracking-wide">Our Story</span>
              <h2 className="text-4xl font-bold text-gray-900 mt-3">Brewing Excellence Since 2018</h2>
            </div>

            <p className="text-lg text-gray-600 leading-relaxed">
              Artisan Brew Coffee House started with a simple dream: to create a space where quality coffee meets genuine community connection. What began as a small passion project has grown into a beloved local destination.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed">
              We source our beans from sustainable farms around the world, roast them locally, and craft each cup with expertise and care. Our baristas are trained artisans who understand that great coffee is an experience, not just a beverage.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 pt-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="flex space-x-4">
                    <div className="flex-shrink-0">
                      <div className="bg-amber-100 p-3 rounded-lg">
                        <Icon className="h-6 w-6 text-amber-700" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                      <p className="text-sm text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
