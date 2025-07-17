import PackageCard from "../../components/Packagecard";

const dummyPackages = [
  {
    id: 1,
    name: "Sundarbans Adventure",
    price: 12000,
    images: ["https://i.ibb.co/8BXg15Y/sundarban.jpg"],
    duration: "3 Days",
    location: "Khulna",
  },
  {
    id: 2,
    name: "Cox's Bazar Beach Tour",
    price: 10000,
    images: ["https://i.ibb.co/RYWnMGG/coxs.jpg"],
    duration: "2 Days",
    location: "Cox's Bazar",
  },
  {
    id: 3,
    name: "Sylhet Nature Escape",
    price: 9500,
    images: ["https://i.ibb.co/4NFHcHv/sylhet.jpg"],
    duration: "3 Days",
    location: "Sylhet",
  },
];

const AllTrips = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center mb-8">All Tour Packages</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {dummyPackages.map((pack) => (
          <PackageCard key={pack.id} pack={pack} />
        ))}
      </div>
    </div>
  );
};

export default AllTrips;
