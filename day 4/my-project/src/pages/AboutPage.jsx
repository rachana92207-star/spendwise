function AboutPage() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Git"];

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-900">About Me</h1>
      <p className="text-gray-600">
        I am a 3rd Semester B.E. ISE student at SJB Institute of Technology, Bengaluru.
      </p>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default AboutPage;