
import { Button } from "@/components/ui/button";

const CallToAction = () => {
  return (
    <div className="bg-agri-green-dark">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          <span className="block">Ready to get started?</span>
          <span className="block text-agri-yellow">Join our community of farmers today.</span>
        </h2>
        <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
          <div className="inline-flex rounded-md shadow">
            <Button className="py-6 px-8 text-lg bg-white text-agri-green-dark hover:bg-gray-100">
              Sign up now
            </Button>
          </div>
          <div className="ml-3 inline-flex rounded-md shadow">
            <Button variant="outline" className="py-6 px-8 text-lg border-white text-white hover:bg-agri-green">
              Learn more
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CallToAction;
