
import { Bell, Calendar, Package, Truck } from "lucide-react";

const features = [
  {
    name: 'Agricultural Products',
    description: 'Browse and purchase high-quality seeds, fertilizers, tools, and more from trusted sellers.',
    icon: Package,
  },
  {
    name: 'Weather Updates',
    description: 'Get real-time weather data and forecasts customized for your farming location.',
    icon: Calendar,
  },
  {
    name: 'Timely Alerts',
    description: 'Receive personalized notifications about weather, crop-specific advice, and market prices.',
    icon: Bell,
  },
  {
    name: 'Efficient Delivery',
    description: 'Track your orders in real-time with our integrated logistics system.',
    icon: Truck,
  },
];

const FeaturesSection = () => {
  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-agri-green font-semibold tracking-wide uppercase">Features</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Everything you need to succeed
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
            KisanSathi Mart provides tools and resources to help modernize your farming operations.
          </p>
        </div>

        <div className="mt-10">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.name} className="pt-6">
                <div className="flow-root bg-white rounded-lg px-6 pb-8 h-full border border-gray-100 hover:border-agri-green transition-colors duration-300 hover:shadow-md">
                  <div className="-mt-6">
                    <div>
                      <span className="inline-flex items-center justify-center p-3 bg-agri-green rounded-md shadow-lg">
                        <feature.icon className="h-6 w-6 text-white" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-gray-900 tracking-tight">{feature.name}</h3>
                    <p className="mt-5 text-base text-gray-500">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection;
