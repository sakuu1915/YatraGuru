import axios from "axios";

const FavoriteButton = ({ place }) => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <button
      onClick={() =>
        axios.post(`${import.meta.env.VITE_API_URL}/api/favorite`, {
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