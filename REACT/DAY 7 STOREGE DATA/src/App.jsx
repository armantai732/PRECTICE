import React, { useState } from "react";
import Main from "../src/component/Main";
import Hero from "../src/component/Hero";
import { useEffect } from "react";
import axios from "axios";



function App() {
  const [repos, setRepos] = useState([
    {
      id: 1,
      title: "React E-commerce",
      content: "E-commerce project",
      image: "https://rukminim2.flixcart.com/image/612/612/xif0q/headphone/n/e/r/ultrapood-bluetooth-shristraders-original-imahg886gt3kp4jy.jpeg?q=70"
    }
  ]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/repos")
      .then(res => setRepos(res.data))
      .catch(err => console.log(err));
  }, []);

  const [selectedRepo, setSelectedRepo] = useState(null);
  const [showEditor, setShowEditor] = useState(false);

  return (
    <div className="flex">
      <Main
        repos={repos}
        setSelectedRepo={setSelectedRepo}
        setShowEditor={setShowEditor}
      />

      <Hero
        repos={repos}
        setRepos={setRepos}
        selectedRepo={selectedRepo}
        setSelectedRepo={setSelectedRepo}
        showEditor={showEditor}
        setShowEditor={setShowEditor}
      />
    </div>
  );
}

export default App;