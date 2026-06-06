const Cards = () => {
  const places = [
    {
      name: "Kerala",
      img: "https://images.unsplash.com/photo-1593691509543-c55fb32c8b3d",
    },
    {
      name: "Manali",
      img: "https://images.unsplash.com/photo-1605640840605-14ac1855827b",
    },
    {
      name: "Goa",
      img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    },
    {
      name: "Dubai",
      img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
    },
    {
      name: "Bali",
      img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    },
  ];

  return (
    <div className="bg-white py-10 px-6">

      <h2 className="text-2xl font-bold mb-6">
        Popular Destinations
      </h2>

      {/* Horizontal Scroll */}
      <div className="flex gap-4 overflow-x-auto scrollbar-hide">

        {places.map((place, i) => (
          <div
            key={i}
            className="min-w-[200px] rounded-xl overflow-hidden shadow-lg hover:scale-105 transition"
          >
            <img
              src={place.img}
              className="h-40 w-full object-cover"
            />

            <div className="p-3">
              <h3 className="font-semibold">{place.name}</h3>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}
export default Cards;