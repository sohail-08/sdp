import { FacebookShareButton, FacebookIcon } from "react-share";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import useAuth from "../../../hooks/useAuth";

// Dummy stories
const dummyStories = [
  {
    id: 1,
    title: "Exploring the Sundarbans",
    summary: "Our adventure deep into the mangrove forest...",
    image: "https://source.unsplash.com/400x250/?forest",
    url: "https://wanderbd.com/story/1",
  },
  {
    id: 2,
    title: "Tea Trails of Srimangal",
    summary: "A refreshing journey through tea gardens...",
    image: "https://source.unsplash.com/400x250/?tea-garden",
    url: "https://wanderbd.com/story/2",
  },
  {
    id: 3,
    title: "Cox’s Bazar Diaries",
    summary: "The longest sea beach in the world, unmatched beauty...",
    image: "https://source.unsplash.com/400x250/?beach",
    url: "https://wanderbd.com/story/3",
  },
  {
    id: 4,
    title: "A Taste of Old Dhaka",
    summary: "Cultural immersion and culinary exploration...",
    image: "https://source.unsplash.com/400x250/?dhaka",
    url: "https://wanderbd.com/story/4",
  },
];

const TouristStories = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stories, setStories] = useState([]);

  useEffect(() => {
    // Replace with random DB fetch later (MongoDB $sample)
    setStories(dummyStories.sort(() => 0.5 - Math.random()).slice(0, 4));
  }, []);

  const handleShareClick = (url) => {
    if (!user) {
      navigate("/login", { state: { from: `/stories/share/${url.split("/").pop()}` } });
    }
  };

  return (
    <section className="my-12 w-11/12 mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold">Tourist Stories</h2>
        <p className="text-gray-600 mt-2">Real experiences shared by real travelers</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stories.map((story) => (
          <div key={story.id} className="bg-base-100 shadow-md rounded-lg overflow-hidden">
            <img src={story.image} alt={story.title} className="w-full h-40 object-cover" />
            <div className="p-4 space-y-2">
              <h3 className="text-xl font-semibold">{story.title}</h3>
              <p className="text-sm text-gray-600">{story.summary}</p>
              <div className="flex justify-between items-center pt-2">
                {user ? (
                  <FacebookShareButton url={story.url}>
                    <FacebookIcon size={32} round />
                  </FacebookShareButton>
                ) : (
                  <button onClick={() => handleShareClick(story.url)} className="text-blue-600 hover:underline">
                    Login to Share
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-8">
        <button onClick={() => navigate("/stories")} className="btn btn-primary">
          All Stories
        </button>
      </div>
    </section>
  );
};

export default TouristStories;
