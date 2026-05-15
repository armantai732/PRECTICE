import React, { useState } from "react";

function Main({ repos, setSelectedRepo, setShowEditor }) {
  const [search, setSearch] = useState("");
  const [openGroup, setOpenGroup] = useState(null);

  

  // 🔥 Group repos by title
  const groupedRepos = repos.reduce((acc, repo) => {
    if (!acc[repo.title]) {
      acc[repo.title] = [];
    }
    acc[repo.title].push(repo);
    return acc;
  }, {});

  const filteredGroups = Object.keys(groupedRepos).filter((title) =>
    title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-1/5 h-[100vh] bg-gray-900 text-white p-4 flex flex-col gap-4">

      {/* New Repo Button */}
      <button
        onClick={() => {
          setSelectedRepo(null);
          setShowEditor(true);
        }}
        className="bg-yellow-400 text-black font-bold py-2 rounded-lg hover:bg-yellow-300 transition"
      >
        + New Repo
      </button>

      {/* Search */}
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full px-3 py-2 rounded-lg text-black"
      />

      {/* Dropdown Groups */}
      <div className="flex flex-col gap-2 overflow-y-auto">

        {filteredGroups.map((title) => (
          <div key={title}>

            {/* Group Header */}
            <div
              onClick={() =>
                setOpenGroup(openGroup === title ? null : title)
              }
              className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg cursor-pointer font-bold flex justify-between"
            >
              {title}
              <span>{openGroup === title ? "▲" : "▼"}</span>
            </div>

            {/* Dropdown Items */}
            {openGroup === title &&
              groupedRepos[title].map((repo) => (
                <div
                  key={repo.id}
                  onClick={() => {
                    setSelectedRepo(repo);
                    setShowEditor(false);
                  }}
                  className="ml-4 mt-1 p-2 bg-gray-700 hover:bg-gray-600 rounded-lg cursor-pointer text-sm"
                >
                  Repo ID: {repo.id}
                </div>
              ))}
          </div>
        ))}

      </div>
    </div>
  );
}

export default Main;