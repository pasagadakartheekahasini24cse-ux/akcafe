import { useState } from 'react';

interface MenuItem {
  name: string;
  description: string;
  price: string;
  popular?: boolean;
}

interface MenuCategory {
  name: string;
  items: MenuItem[];
}

export function Menu() {
  const [activeCategory, setActiveCategory] = useState('Signature Drinks');

  const menuData: MenuCategory[] = [
    {
      name: 'Signature Drinks',
      items: [
        { name: 'Artisan Espresso', description: 'Rich, bold espresso shot made from our house blend', price: '$3.50', popular: true },
        { name: 'Honey Lavender Latte', description: 'Smooth espresso with steamed milk, honey, and lavender', price: '$5.50', popular: true },
        { name: 'Cold Brew Float', description: 'Cold brew coffee with vanilla ice cream', price: '$6.00' },
        { name: 'Maple Cinnamon Cappuccino', description: 'Classic cappuccino with maple syrup and cinnamon', price: '$5.00' },
        { name: 'Caramel Macchiato', description: 'Espresso with vanilla, milk, and caramel drizzle', price: '$5.50' },
        { name: 'Mocha Delight', description: 'Espresso with chocolate and steamed milk', price: '$5.25' }
      ]
    },
    {
      name: 'Classic Coffee',
      items: [
        { name: 'Drip Coffee', description: 'Freshly brewed daily from premium beans', price: '$3.00' },
        { name: 'Americano', description: 'Espresso with hot water', price: '$3.75' },
        { name: 'Latte', description: 'Espresso with steamed milk', price: '$4.50' },
        { name: 'Cappuccino', description: 'Espresso with foamed milk', price: '$4.50' },
        { name: 'Flat White', description: 'Espresso with microfoam milk', price: '$4.75' },
        { name: 'Cortado', description: 'Espresso with equal parts steamed milk', price: '$4.25' }
      ]
    },
    {
      name: 'Pastries & Food',
      items: [
        { name: 'Butter Croissant', description: 'Flaky, buttery French pastry', price: '$4.00', popular: true },
        { name: 'Chocolate Muffin', description: 'Rich chocolate muffin with chocolate chips', price: '$4.50' },
        { name: 'Avocado Toast', description: 'Sourdough with avocado, olive oil, and sea salt', price: '$8.50', popular: true },
        { name: 'Breakfast Sandwich', description: 'Egg, cheese, and choice of meat on a croissant', price: '$9.00' },
        { name: 'Blueberry Scone', description: 'Fresh baked scone with blueberries', price: '$4.25' },
        { name: 'Banana Bread', description: 'Homemade banana bread slice', price: '$4.00' }
      ]
    }
  ];

  const currentMenu = menuData.find(cat => cat.name === activeCategory);

  return (
    <section id="menu" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-700 font-semibold text-sm uppercase tracking-wide">Our Menu</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-3 mb-4">Crafted with Passion</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our carefully curated selection of artisanal coffee drinks, teas, and fresh pastries.
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-white rounded-lg shadow-md p-1">
            {menuData.map((category) => (
              <button
                key={category.name}
                onClick={() => setActiveCategory(category.name)}
                className={`px-6 py-3 rounded-lg font-medium transition ${
                  activeCategory === category.name
                    ? 'bg-amber-700 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentMenu?.items.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition group"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-amber-700 transition">
                  {item.name}
                </h3>
                {item.popular && (
                  <span className="bg-amber-100 text-amber-700 text-xs font-semibold px-2 py-1 rounded-full">
                    Popular
                  </span>
                )}
              </div>
              <p className="text-gray-600 mb-4 leading-relaxed">{item.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-amber-700">{item.price}</span>
                <button className="bg-amber-700 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-amber-800 transition">
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
