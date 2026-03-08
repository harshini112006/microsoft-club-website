function MemberCard({ name, role, onClick }) {
  const colors = [
    "border-blue-500",
    "border-red-500",
    "border-yellow-500",
    "border-green-500"
  ];

  const randomColor = colors[Math.floor(Math.random() * colors.length)];

  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-xl shadow-md p-6 text-center cursor-pointer
      border-t-4 ${randomColor}
      transform hover:-translate-y-2 hover:shadow-2xl
      transition duration-300`}
    >
      {/* Avatar */}
      <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
        {name.charAt(0)}
      </div>

      <h2 className="text-lg font-semibold">{name}</h2>

      <p className="text-gray-500">{role}</p>
    </div>
  );
}

export default MemberCard;