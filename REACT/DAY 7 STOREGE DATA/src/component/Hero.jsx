import React, { useState, useEffect } from "react";
import axios from "axios";


function Hero({
  repos,
  setRepos,
  selectedRepo,
  setSelectedRepo,
}) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    if (selectedRepo) {
      setTitle(selectedRepo.title);
      setContent(selectedRepo.content);
      setImage(selectedRepo.image || "");
    } else {
      setTitle("");
      setContent("");
      setImage("");
    }
  }, [selectedRepo]);


  const handleSave = async () => {
    if (!title.trim()) return alert("Title required!");

    if (selectedRepo) {
      const res = await axios.put(
        `http://localhost:5000/api/repos/${selectedRepo._id}`,
        { title, content, image }
      );
    } else {
      const res = await axios.post(
        "http://localhost:5000/api/repos",
        { title, content, image }
      );
    }

    const updatedRepos = await axios.get("http://localhost:5000/api/repos");
    setRepos(updatedRepos.data);
    setSelectedRepo(null);
  };

  const handleDelete = async () => {
  await axios.delete(
    `http://localhost:5000/api/repos/${selectedRepo._id}`
  );

  const updatedRepos = await axios.get("http://localhost:5000/api/repos");
  setRepos(updatedRepos.data);
  setSelectedRepo(null);
};

  return (
    <div className="w-4/5 h-[100vh] bg-gray-950 text-white p-6 flex flex-col">

      {/* Title */}
      <input
        type="text"
        placeholder="Enter File Name..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="bg-gray-800 text-white px-4 py-2 rounded-md mb-4 outline-none border border-gray-700"
      />

      {/* Code Editor */}
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write your code here..."
        className="flex-1 bg-black text-green-400 font-mono p-4 rounded-md outline-none border border-gray-700 resize-none"
      />

      {/* Image URL Input */}
      <input
        type="text"
        placeholder="Paste Image URL here..."
        value={image}
        onChange={(e) => setImage(e.target.value)}
        className="bg-gray-800 text-white px-4 py-2 rounded-md mt-4 outline-none border border-gray-700"
      />

      {/* Image Preview */}
      {image && (
        <div className="mt-4">
          <img
            src={image}
            alt="Preview"
            className="max-h-60 rounded-md border border-gray-700"
          />
        </div>
      )}

      {/* Buttons */}
      <div className="flex gap-4 mt-4">

        <button
          onClick={handleSave}
          className="bg-blue-600 px-4 py-2 rounded-md hover:bg-blue-700"
        >
          {selectedRepo ? "Update" : "Save"}
        </button>

        {selectedRepo && (
          <button
            onClick={handleDelete}
            className="bg-red-600 px-4 py-2 rounded-md hover:bg-red-700"
          >
            Delete
          </button>
        )}

      </div>
    </div>
  );
}

export default Hero;