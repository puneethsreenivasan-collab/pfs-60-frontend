import React, { useState, useEffect } from "react";
import "../../styles/mens.css";
import axios from "axios";
import { Link } from "react-router-dom";
const Mens = () => {
  // 1 store the url in the variable
  const coverImage_url = "https://pfs-60-backend.onrender.com/coverImages";
  // 2 crate a state to store the data
  let [coverImages, setCoverImages] = useState([]);
  const getCoverImages = () => {
    axios.get(coverImage_url).then((res) => {
      setCoverImages(res.data).catch((err) => {
        alert("network error");
      });
    });
  };
  // 3 create a function to fetch the data
  // 4 using axios get the data
  //5 using then and catch or try and catch to get the data and store it in the state
  // 6 call the function in the useEffect hook to fetch the data
  useEffect(() => {
    getCoverImages();
  });
  return (
    <div className="menscontainer">
      {/* display the data uisng filter and  map method  */}
      {coverImages
        .filter((x) => x.category === "Mens")
        .map((x) => {
          return <div className="menscard">
           
            <Link to={'/Menspro'} > <img src={x.url} alt="" height="100%" width="100%"/></Link>
           
          </div>;
        })}
      Mens
    </div>
  );
};

export default Mens;
