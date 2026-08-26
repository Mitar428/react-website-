import  { useState } from "react";
import { useNavigate } from "react-router-dom";

import image1 from "../images/image 1.png";
import image2 from "../images/image 2.png";
import image3 from "../images/image 3.png";
import image8 from "../images/image 8.png";
import image9 from "../images/image 9.png";
import image10 from "../images/image 10.png";
import image12 from "../images/image 12.png";
import image14 from "../images/image 14.png";
import image15 from "../images/image 15.png";
import image16 from "../images/image 16.png";
import image17 from "../images/image 17.png";
import image5 from "../images/image 5.png";
import image6 from "../images/image 6.png";
import image7 from "../images/image 7.png";
import image13 from "../images/image 13.png";

import "../shop.css";


function Shop() {
  const product = [
    "Peperomia Ginny",
    "Bird’s Nest Fern",
    "Large Majesty Palm",
    "Pet Friendly Plant",
  ];

  const [products] = useState(product);
  const [value, setValue] = useState("");
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  

  return (
    <div className="container">
         <div className="hamburger-menu">

                <button
                className={`hamburger ${menuOpen ? "open" : ""}`}
                onClick={() => setMenuOpen(!menuOpen)}
                >
                <span></span>
                <span></span>
                <span></span>
                </button>

                {menuOpen && (
                <div className="mobile-menu">
                <a href="/">Home</a>
                <a href="/shop">Shop</a>
                <a href="/about">About</a>
                <a href="/contact">Contact</a>
                </div>
                )}

  
      <div className="baner">
        <div className="description">
          <div className="text-left">
            <h2>Happiness<br />blooms from<br />within</h2>
            <h5>
              Our environment, the world in which we live and<br />
              work, is a mirror of our attitudes and expectations.
            </h5>
            <div className="buttons">
              <button className="shopnow">shop now</button>
              <button className="Exploreplants">Explore plants</button>
            </div>
          </div>

          <div className="images">
            <div className="imagesgroup">
              <img src={image2} alt="Bird’s Nest Fern" />
              <img src={image3} alt="Large Majesty Palm" />
            </div>

            <div className="containerimage">
              <div className="imagesgroup1">
                <img src={image1} alt="Peperomia Ginny" />
                <div className="overlay">
                  <div className="text">
                    <h2>Anthurium Flower</h2>
                    <h3>
                      The flower of human being. It has meaningful<br />
                      of fact that the plant always grow whatever<br />
                      season and weather...
                    </h3>
                    <button className="textbutton">Read More</button>
                  </div>

      

                </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    
      <div className="description2">
        <h2 id="greentext">Featured</h2>
        <h2 id="greentext">view all</h2>
      </div>

      <div className="Products">
        <div className="image8">
          <img src={image8} alt="Peperomia Ginny plant" />
          <div className="description-products">
            <h4 id="peperomia">Peperomia Ginny</h4>
            <h3>$25</h3>
          </div>
          <div className="buttonType">
            <button id="greenButton" onClick={() => navigate("/peperomia")} >
              Buy
            </button>
          </div>
        </div>

        <div className="image9">
          <img src={image9} alt="Bird’s Nest Fern plant" />
          <div className="description-products">
            <h4 id="peperomia">Bird’s Nest Fern</h4>
            <h3>$45</h3>
          </div>
          <div className="buttonType">
            <button id="whitebutton">Buy</button>
          </div>
        </div>

        <div className="image10">
          <img src={image10} alt="Large Majesty Palm plant" />
          <div className="description-products">
            <h4 id="peperomia">Large Majesty Palm</h4>
            <h3>$52</h3>
          </div>
          <div className="buttonType">
            <button id="whitebutton">Buy</button>
          </div>
        </div>

        <div className="image12">
          <img src={image12} alt="Pet Friendly Plant" />
          <div className="description-products">
            <h4 id="peperomia">Pet Friendly Plant</h4>
            <h3>$30</h3>
          </div>
          <div className="buttonType">
            <button id="whitebutton">Buy</button>
          </div>
        </div>
      </div>


      <div className="border">
        <input
          type="text"
          placeholder="searching"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </div>

      {value &&
        products
          .filter((item) => item.toLowerCase().includes(value.toLowerCase()))
          .map((item, index) => (
            <div key={index}>
              <h4>{item}</h4>
            </div>
          ))}

      <div className="colorful">
        <h3>Colorfull New Arrivals</h3>
        <h3>view all</h3>
      </div>

      <div className="imagesgallery">
        <div className="image14"><img src={image14} alt="Plant 14" /></div>
        <div className="image15"><img src={image15} alt="Plant 15" /></div>
        <div className="image16"><img src={image16} alt="Plant 16" /></div>
        <div className="image17"><img src={image17} alt="Plant 17" /></div>
      </div>

    
      <div className="containerimages">
        <h3>Plant Stands</h3>
        <div className="photos">
          <img src={image5} alt="Plant Stand 1" />
          <img src={image6} alt="Plant Stand 2" />
          <img src={image7} alt="Plant Stand 3" />
        </div>
      </div>

      
      <div className="conatinerservice">
        <div className="border2"><img src={image13} alt="Free Shipping Service Background" /></div>
      </div>

      <div className="borderdescribe2">
        <h2>Free Shipping Services</h2>
        <h4>*only for the same region</h4>
        <h5>+62 1189-2719-00</h5>
        <h5>order@platify.co</h5>
      </div>

   
      <div className="map">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.605907764809!2d-122.41981692460354!3d37.775837812099496!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c3e5518f5%3A0xe5c7f2eb1e49e776!2sNEMA%20San%20Francisco!5e0!3m2!1ssr!2srs!4v1764078463636!5m2!1ssr!2srs"
          width="50%"
          height="300px"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Company Location"
        ></iframe>
      </div>
    </div>
  );
}

export default Shop;
