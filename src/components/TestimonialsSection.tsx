
const testimonials = [
  {
    id: 1,
    content: "KisanSathi Mart has revolutionized how I purchase farming supplies. The weather alerts have been incredibly helpful during planting season.",
    author: "Rajesh Kumar",
    location: "Punjab",
  },
  {
    id: 2,
    content: "The crop-specific alerts have saved my harvest multiple times. I love how everything is in one place, from shopping to weather forecasts.",
    author: "Sunita Patel",
    location: "Gujarat",
  },
  {
    id: 3,
    content: "Being able to track market prices has helped me make better decisions about when to sell my crops. This platform is a game-changer.",
    author: "Venkat Reddy",
    location: "Telangana",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-12 bg-agri-beige bg-opacity-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-agri-green font-semibold tracking-wide uppercase">Testimonials</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Trusted by Farmers Across India
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
            Here's what our community of farmers has to say about KisanSathi Mart.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="h-full flex flex-col">
                <div className="flex-grow">
                  <svg 
                    className="h-8 w-8 text-agri-green-light opacity-25" 
                    fill="currentColor" 
                    viewBox="0 0 32 32" 
                    aria-hidden="true"
                  >
                    <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                  </svg>
                  <p className="mt-4 text-base text-gray-600">
                    {testimonial.content}
                  </p>
                </div>
                <div className="mt-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-agri-green">
                        <span className="text-sm font-medium leading-none text-white">
                          {testimonial.author.charAt(0)}
                        </span>
                      </div>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-900">
                        {testimonial.author}
                      </p>
                      <p className="text-sm text-gray-500">
                        {testimonial.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
