import React, { useEffect, useState } from "react";
import "../../styles/cart.css";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart } from "../../redux/CreateSlice";
import axios from "axios";

const Cart = () => {
  // let cartdata = useSelector((state) => state.cart).cart
  let dispatch = useDispatch();

  let [cart_data, setCart_data] = useState([]);
  let cart_url = "https://pfs-60-backend.onrender.com/cartItems";
  const getCart = () => {
    axios
      .get(cart_url)
      .then((res) => {
        setCart_data(res.data);
      })
      .catch((err) => {
        alert("network error");
      });
  };

  useEffect(() => {
    getCart();
  }, []);

  const removeCartItem = ( id) => {
    dispatch(removeFromCart(id));
    axios.delete(`${cart_url}/${id}`)
    .then(() => {
      alert("removed from cart");
      getCart();
    })
    .catch((err) => {
      alert("network error");
    });
  };

  return (
    <div className="cart-container">
      {cart_data.map((item) => {
        return (
          <div className="cart-card" key={item.id}>
            <img src={item.image} alt="" height="200px" width="200px" />
            <h3>Product Name {item.name}</h3>
            <p>Price: ${item.price.toFixed(2)}</p>
            <button
              onClick={() => {
                removeCartItem(item.id);
              }}
            >
              Remove
            </button>

            <button> inc 1</button>
            <button> dec 1</button>
          </div>
        );
      })}
    </div>
  );
};

export default Cart;
