import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { Link } from "react-router-dom";

// Dummy data for now
const dummyPackages = [
  {
    id: "pkg1",
    title: "Explore the Sundarbans",
    type: "Adventure",
    price: 12000,
    image: "https://i.ibb.co/Sf6RhDp/sundarbans.jpg",
  },
  {
    id: "pkg2",
    title: "Beach Retreat at Cox’s Bazar",
    type: "Relaxation",
    price: 9500,
    image: "https://i.ibb.co/dPQPhKm/coxs-bazar.jpg",
  },
  {
    id: "pkg3",
    title: "Cultural Tour of Dhaka",
    type: "Culture",
    price: 6000,
    image: "https://i.ibb.co/yRX30w4/dhaka-tour.jpg",
  },
  {
    id: "pkg4",
    title: "Sylhet Tea Garden Getaway",
    type: "Nature",
    price: 10500,
    image: "https://i.ibb.co/rd9JKph/sylhet.jpg",
  },
  {
    id: "pkg5",
    title: "Historical Sites of North Bengal",
    type: "History",
    price: 8500,
    image: "https://i.ibb.co/n7T4cgS/mahasthangarh.jpg",
  },
];

const dummyGuides = [
  {
    id: "guide1",
    name: "Abdul Karim",
    experience: "5+ years",
    language: "Bangla, English",
    photo: "https://i.ibb.co/LCy1N7Y/guide1.jpg",
    specialty: "Wildlife & Eco Tours",
  },
  {
    id: "guide2",
    name: "Fatema Akter",
    experience: "3 years",
    language: "Bangla, Hindi",
    photo: "https://i.ibb.co/VjpZQy1/guide2.jpg",
    specialty: "Cultural & Historical Tours",
  },
  {
    id: "guide3",
    name: "Tanvir Hasan",
    experience: "4 years",
    language: "Bangla, English",
    photo: "https://i.ibb.co/0VQnqb9/guide3.jpg",
    specialty: "Adventure Tours",
  },
  {
    id: "guide4",
    name: "Sadia Rahman",
    experience: "6 years",
    language: "Bangla, English, French",
    photo: "https://i.ibb.co/sJk4D76/guide4.jpg",
    specialty: "City Tours",
  },
  {
    id: "guide5",
    name: "Jahidul Islam",
    experience: "2 years",
    language: "Bangla",
    photo: "https://i.ibb.co/wKp6XcK/guide5.jpg",
    specialty: "Local Cuisine & Markets",
  },
  {
    id: "guide6",
    name: "Rumana Hossain",
    experience: "4.5 years",
    language: "Bangla, English, Arabic",
    photo: "https://i.ibb.co/jWVhRgf/guide6.jpg",
    specialty: "Desert & Remote Area Tours",
  },
  {
    id: "guide7",
    name: "Shakib Al Mamun",
    experience: "3.5 years",
    language: "Bangla, English",
    photo: "https://i.ibb.co/Y20FtRn/guide7.jpg",
    specialty: "Mountain & Nature Trails",
  },
];

// Random selection helper
const getRandomItems = (arr, count) => {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

const TourismAndGuide = () => {
  const randomPackages = getRandomItems(dummyPackages, 3);
  const randomGuides = getRandomItems(dummyGuides, 6);

  return (
    <section className="py-12 bg-base-200">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Tourism & Travel Guide</h2>

        <Tabs>
          <TabList className="flex justify-center gap-4 mb-6">
            <Tab className="btn btn-outline">Our Packages</Tab>
            <Tab className="btn btn-outline">Meet Our Tour Guides</Tab>
          </TabList>

          {/* Packages Tab */}
          <TabPanel>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {randomPackages.map(pkg => (
                <div key={pkg.id} className="card bg-base-100 shadow-xl">
                  <figure>
                    <img src={pkg.image} alt={pkg.title} className="h-52 w-full object-cover" />
                  </figure>
                  <div className="card-body">
                    <h3 className="card-title">{pkg.title}</h3>
                    <p className="text-sm">Tour Type: {pkg.type}</p>
                    <p className="text-sm">Price: ৳ {pkg.price}</p>
                    <div className="card-actions justify-end">
                      <Link to={`/packages/${pkg.id}`}>
                        <button className="btn btn-sm btn-primary">View Package</button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabPanel>

          {/* Tour Guides Tab */}
          <TabPanel>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {randomGuides.map(guide => (
                <div key={guide.id} className="card bg-base-100 shadow-xl">
                  <figure>
                    <img src={guide.photo} alt={guide.name} className="h-52 w-full object-cover" />
                  </figure>
                  <div className="card-body">
                    <h3 className="card-title">{guide.name}</h3>
                    <p className="text-sm">Experience: {guide.experience}</p>
                    <p className="text-sm">Languages: {guide.language}</p>
                    <p className="text-sm">Specialty: {guide.specialty}</p>
                    <div className="card-actions justify-end">
                      <Link to={`/guides/${guide.id}`}>
                        <button className="btn btn-sm btn-secondary">View Profile</button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabPanel>
        </Tabs>
      </div>
    </section>
  );
};

export default TourismAndGuide;
