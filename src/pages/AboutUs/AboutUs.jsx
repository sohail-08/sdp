const AboutUs = () => {
  const projects = [
    {
      name: "Wander BD",
      description: "Tourism management website focused on Bangladesh",
      link: "https://wanderbd.vercel.app",
    },
    {
      name: "Event Explorer",
      description: "Event discovery and management platform",
      link: "https://eventexplorer.vercel.app",
    },
    {
      name: "EduLearn",
      description: "Online learning platform for students",
      link: "https://edulearn.vercel.app",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold text-center mb-8">About the Developer</h1>

      <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
        <img
          src="https://i.ibb.co/6gdKhjr/developer.jpg" // Replace with your image
          alt="Developer"
          className="w-40 h-40 rounded-full object-cover"
        />
        <div>
          <h2 className="text-2xl font-semibold">Sohail Ahmed</h2>
          <p className="mt-2 text-gray-600">
            I'm a passionate full-stack web developer focused on building modern and scalable
            applications with React, Firebase, Node.js, and MongoDB. I enjoy creating user-centric
            solutions that solve real-world problems and offer delightful user experiences.
          </p>
        </div>
      </div>

      <div className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Projects I've Built</h2>
        <ul className="space-y-4">
          {projects.map((project, idx) => (
            <li key={idx} className="border rounded-lg p-4 shadow hover:shadow-md transition">
              <h3 className="text-lg font-semibold">{project.name}</h3>
              <p className="text-gray-600">{project.description}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline mt-1 inline-block"
              >
                Visit Project
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-4">
        <h2 className="text-2xl font-semibold mb-4">Connect With Me</h2>
        <ul className="space-y-2">
          <li>
            <span className="font-medium">GitHub:</span>{" "}
            <a
              href="https://github.com/sohaildev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline"
            >
              github.com/sohaildev
            </a>
          </li>
          <li>
            <span className="font-medium">LinkedIn:</span>{" "}
            <a
              href="https://linkedin.com/in/sohaildev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline"
            >
              linkedin.com/in/sohaildev
            </a>
          </li>
          <li>
            <span className="font-medium">Email:</span>{" "}
            <a href="mailto:sohail@example.com" className="text-blue-600 underline">
              sohail@example.com
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default AboutUs;
