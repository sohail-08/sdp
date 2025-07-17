import { useParams } from "react-router-dom";
import StoryCard from "../Community/StoryCard";


// Dummy guide info and stories
const dummyGuide = {
  id: "g1",
  name: "Rafiq Hossain",
  image: "https://i.ibb.co/F3VyxMC/guide1.jpg",
  bio: "I’ve been a tour guide for over 10 years, leading trips across Bangladesh's beautiful landmarks.",
  experience: "10+ years",
  contact: "rafiq@example.com",
};

const dummyStories = [
  {
    id: "s1",
    title: "Sundarban Jungle Safari",
    image: "https://i.ibb.co/8BXg15Y/sundarban.jpg",
    summary: "Exploring the wild side of Bangladesh with tourists.",
    authorId: "g1",
  },
  {
    id: "s2",
    title: "Trekking in Bandarban",
    image: "https://i.ibb.co/3dZTZG7/bandarban.jpg",
    summary: "A thrilling trek to Nilgiri hills!",
    authorId: "g1",
  },
];

const TourGuideProfile = () => {
  const { id } = useParams(); // In real case, fetch based on id

  const guideStories = dummyStories.filter((story) => story.authorId === id);

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      {/* Guide Info */}
      <div className="flex flex-col md:flex-row gap-6 items-center mb-10">
        <img
          src={dummyGuide.image}
          alt={dummyGuide.name}
          className="w-40 h-40 object-cover rounded-full shadow-md"
        />
        <div>
          <h2 className="text-3xl font-bold">{dummyGuide.name}</h2>
          <p className="text-gray-600 mt-2">{dummyGuide.bio}</p>
          <p className="text-sm text-gray-500 mt-1">
            Experience: {dummyGuide.experience}
          </p>
          <p className="text-sm text-gray-500">Contact: {dummyGuide.contact}</p>
        </div>
      </div>

      {/* Guide Stories */}
      <h3 className="text-2xl font-semibold mb-4">Stories by {dummyGuide.name}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {guideStories.length ? (
          guideStories.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))
        ) : (
          <p className="text-gray-500">No stories found.</p>
        )}
      </div>
    </div>
  );
};

export default TourGuideProfile;
