import axios from "axios";

const FavoriteButton = ({ place }) => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <button
      onClick={() =>
        axios.post("http://localhost:5000/api/favorite", {
          place,
          user: user?.email,
        })
      }
      className="text-red-500"
    >
      ❤️ Save
    </button>
  );
};

export default FavoriteButton;