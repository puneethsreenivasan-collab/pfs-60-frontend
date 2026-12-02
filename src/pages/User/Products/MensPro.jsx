import React, { useState, useEffect } from "react";
import "../../../styles/menspro.css";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addToCart } from "../../../redux/CreateSlice";

// import { Link } from "react-router-dom";
const MensPro = () => {

let Cart_url = "https://pfs-60-backend.onrender.com/cartItems"


  const dispatch = useDispatch();

  // 1 store the url in the variable
  const productlist_url = "https://pfs-60-backend.onrender.com/productsList";
  // 2 crate a state to store the data
  let [productlist, setProductList] = useState([]);
  const getProductList = () => {
    axios.get(productlist_url).then((res) => {
      setProductList(res.data).catch((err) => {
        alert("network error");
      });
    });
  };
  // 3 create a function to fetch the data
  // 4 using axios get the data
  //5 using then and catch or try and catch to get the data and store it in the state
  // 6 call the function in the useEffect hook to fetch the data
  useEffect(() => {
    getProductList();
  }, []);

  const handleAddToCart = (x) => {
    dispatch(addToCart(x));
    axios.post(Cart_url,x)
    .then(()=>{
      alert("added to cart")
    })
    .catch((err)=>{
      alert("network error")
    })
  };

  return (
    <div className="mensprocontainer">
      {/* display the data uisng filter and  map method  */}
      {productlist
        .filter((x) => x.category === "Mens")
        .map((x) => {
          return (
            <div className="mensprocard" key={x.id}>
              <img src={x.image} alt="" height="200px" width="100%" />

              <h3>{x.name}</h3>
              <p>
                org Price <del>{x.rating} </del>
                <mark>des Price {x.price}</mark>
              </p>
              <h3>{x.price}</h3>
              <button>Buy Now</button>
              <button onClick={() => handleAddToCart(x)}>Add to Cart</button>
            </div>
          );
        })}
    </div>
  );
};

export default MensPro;
