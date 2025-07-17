import { useEffect, useState } from "react";
import StoryCard from "./StoryCard";

const Community = () => {
  const [stories, setStories] = useState([]);

  useEffect(() => {
    // Dummy data for now. Replace with API fetch later.
    setStories([
      {
        id: 1,
        title: "Exploring Sylhet's Hidden Gems",
        image: "https://i.ibb.co/1L2VfTf/sylhet.jpg",
        user: {
          name: "Hasan",
          image: "https://i.ibb.co/tbC8GB6/user1.jpg",
        },
        description: "Sylhet is truly beautiful in the monsoon!",
      },
      {
        id: 2,
        title: "Cox's Bazar Memories",
        image: "https://i.ibb.co/VHzHk7j/coxbazar.jpg",
        user: {
          name: "Nusrat",
          image: "https://i.ibb.co/3szKVFv/user2.jpg",
        },
        description: "Longest sea beach and unforgettable sunset!",
      },
    ]);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6 text-center">Community Stories</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stories.map((story) => (
          <StoryCard key={story.id} story={story} />
        ))}
      </div>
    </div>
  );
};

export default Community;
