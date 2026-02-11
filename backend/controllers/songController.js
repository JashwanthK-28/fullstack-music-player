import axios from "axios";

const getSongs = async (req, res) => {
  try {
    const response = await axios.get(
      "https://api.jamendo.com/v3.0/tracks/?client_id=81bda05b&format=jsonpretty&limit=15",
    );
    const data = response.data;
    res.status(200).json(data);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: error.message });
  }
};

const getPlaylistByTag = async (req, res) => {
  try {
    const tag = (req.params.tag || req.query.tag || "").toString().trim();
    if (!tag) {
      return res.status(400).json({ message: "Tag parameter is required" });
    }
    const limit = parseInt(req.query.limit ?? "10", 10) || 10;
    const clientId = "81bda05b";
    const params = {
      client_id: clientId,
      format: "jsonpretty",
      tags: tag,
      limit,
    };

    const response = await axios.get("https://api.jamendo.com/v3.0/tracks/", {
      params,
    });
    return res.status(200).json(response.data);
  } catch (error) {
    console.error("Playlist tag error:", error);
    res.status(500).json({ message: "Error fetching playlist by tag" });
  }
};

const toggleFavourite = async (req, res) => {
  try {
    const user = req.user;
    const song = req.body.song;

    const exists = user.favourites.find((fav) => fav.id === song.id);
    if (exists) {
      user.favourites = user.favourites.filter((fav) => fav.id !== song.id);
    } else {
      user.favourites.push(song);
    }
    await user.save();
    res.status(200).json({ favourites: user.favourites });
  } catch (error) {
    console.error("Error toggling favourite:", error);
    res.status(500).json({ message: "Error toggling favourite" });
  }
};

export { getSongs, getPlaylistByTag, toggleFavourite };
