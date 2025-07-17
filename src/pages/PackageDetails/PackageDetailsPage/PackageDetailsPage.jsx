import AboutTour from "../AboutTour/AboutTour";
import BookingForm from "../BookingForm/BookingForm";
import Gallery from "../Gallery/Gallery";
import TourGuideList from "../TourGuide/TourGuideList";
import TourPlan from "../TourPlan/TourPlan";


const PackageDetailsPage = () => {
  // Dummy data for gallery images
  const images = [
    "https://source.unsplash.com/600x400/?bangladesh,river",
    "https://source.unsplash.com/600x400/?sundarban",
    "https://source.unsplash.com/600x400/?cox-bazar,beach",
    "https://source.unsplash.com/600x400/?tea-garden",
    "https://source.unsplash.com/600x400/?hill-tracts",
    "https://source.unsplash.com/600x400/?boat,bangladesh",
  ];

  // About tour data
  const aboutTourData = {
    title: "About the Tour",
    description: `
      Discover the natural beauty, rich culture, and historical heritage of Bangladesh in this immersive guided tour.
      From the serene beaches of Cox's Bazar to the lush tea gardens of Sylhet and the mysterious Sundarbans,
      this package offers a perfect blend of adventure and relaxation. All accommodations and transport are covered.
    `,
  };

  // Tour plan data
  const tourPlanData = [
    {
      day: "Day 1 - Arrival in Dhaka",
      activities: "Meet your guide at the airport, transfer to the hotel, and enjoy a welcome dinner.",
    },
    {
      day: "Day 2 - Dhaka City Tour",
      activities: "Explore Lalbagh Fort, Ahsan Manzil, and the National Museum. Rickshaw ride in Old Dhaka.",
    },
    {
      day: "Day 3 - Travel to Sundarbans",
      activities: "Depart for Khulna, board the boat for the Sundarbans journey.",
    },
  ];

  // Dummy tour guides data
  const dummyGuides = [
    {
      id: 1,
      name: "Fahim Rahman",
      image: "https://i.ibb.co/3RLt4Jx/guide1.jpg",
      experience: "5 years",
      language: "Bangla, English",
    },
    {
      id: 2,
      name: "Shamima Akter",
      image: "https://i.ibb.co/jLGJW6y/guide2.jpg",
      experience: "3 years",
      language: "Bangla",
    },
    // Add more guides to reach at least 10 if needed
  ];

  // Dummy logged-in user info (replace with auth context in real use)
  const user = {
    name: "John Doe",
    email: "john@example.com",
    photoURL: "https://i.pravatar.cc/150?img=3",
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Gallery Section */}
      <Gallery images={images} />

      {/* About The Tour Section */}
      <AboutTour title={aboutTourData.title} description={aboutTourData.description} />

      {/* Tour Plan Section */}
      <TourPlan plan={tourPlanData} />

      {/* Tour Guides Section */}
      <TourGuideList guides={dummyGuides} />

      {/* Booking Form Section */}
      <section className="my-12">
        <h2 className="text-3xl font-bold mb-6 border-b-2 border-primary pb-2">
          Book Your Tour
        </h2>
        <BookingForm packageName="Explore Bangladesh 7 Days" user={user} guides={dummyGuides} />
      </section>
    </div>
  );
};

export default PackageDetailsPage;
