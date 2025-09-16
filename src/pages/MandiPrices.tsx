import Footer from "@/components/Footer";
import { MandiPrices } from "../components/mandi/MandiPrices";

const MandiPricesPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <MandiPrices />
      </main>
      <Footer />
    </div>
  );
};

export default MandiPricesPage;
