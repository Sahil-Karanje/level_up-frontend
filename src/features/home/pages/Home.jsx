import './home.css'
import React, { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';

const dresses = [
  {
    "_id": "68de42136c04e928278433a8",
    "name": "Aahwan Solid Halter Neck Solid",
    "longDescription": "The model (height 5'7\") is wearing a size S\r\nMaterial: 95% Cotton, 5% Spedex, Pattern: Solid.\r\nNeckline-Halter Neck,Style-Elegant,Sleeve Type:-Sleeveless,Hem Shaped:-Pencil\r\nPattern Type:-Plain,Fit Type:-Slim Fit,Length:-Midi,Fabric-Slight Stretch\r\nThis casual dress would be great to wear on daily life, work, vocation, weekend, shopping, casual outtings, dating, etc..Look great with your sandals, heels, flats, or boots, or lay with blazer, jacket, cardigan in cool days.",
    "shortDescription": "Bodycon Midi Dress for Women's & Girl's",
    "price": {
      "$numberDecimal": "45000"
    },
    "discountPrice": {
      "$numberDecimal": "39000"
    },
    "stock": 100,
    "brand": "Zara",
    "category": "Dress",
    "subCategory": "Midi Dress",
    "imageUrl": "/uploads/1759396371975.jpg",
    "displayImageUrl": "/uploads/1759396371976.png",
    "averageRating": null,
    "storeName": "Hell Store",
    "__v": 0
  },
  {
    "_id": "68de68fe6b87034743ffd4c7",
    "name": "Flared Sleeve Casual Dress",
    "longDescription": "Pattern: Geometric Print\r\nFabric: Crepe\r\nSleeve Type: Flared Sleeve\r\nDress Type: Maxi\r\nManufacturerSheetal Associates, Sheetal Associates\r\nPackerSheetal Associates\r\nImporterSheetal Associates\r\nItem Weight250 g\r\nItem Dimensions LxWxH20 x 25 x 3 Centimeters\r\nNet Quantity1.0 count\r\nGeneric NameCasual Dress",
    "shortDescription": "Geometric Print Crepe Flared Sleeve Casual Dress",
    "price": {
      "$numberDecimal": "31000"
    },
    "discountPrice": {
      "$numberDecimal": "29999"
    },
    "stock": 100,
    "brand": "Flared",
    "category": "Dress",
    "subCategory": "Maxi",
    "imageUrl": "/uploads/1759406334810.jpg",
    "displayImageUrl": "/uploads/1759406334811.png",
    "averageRating": null,
    "storeName": "Hell Store",
    "__v": 0
  },
  {
    "_id": "68de69996b87034743ffd4c9",
    "name": "Annabelle by Pantaloons",
    "longDescription": "ManufacturerADITYA BIRLA FASHION AND RETAIL LIMITED - Mumbai, Piramal Agastya Corporate Park Building A 4th 5th Floor Unit No 401, 403, 501, 502, L B S Road Kurla Mumbai 400070\r\nPackerPiramal Agastya Corporate Park Building A 4th 5th Floor Unit No 401, 403, 501, 502, L B S Road Kurla Mumbai 400070\r\nImporterPiramal Agastya Corporate Park Building A 4th 5th Floor Unit No 401, 403, 501, 502, L B S Road Kurla Mumbai 400070\r\nItem Weight200 g\r\nItem Dimensions LxWxH15 x 12 x 3 Centimeters\r\nGeneric NameDress",
    "shortDescription": "Women's Fit and Flare Polyester Classic Below The Knee Dress",
    "price": {
      "$numberDecimal": "68000"
    },
    "discountPrice": {
      "$numberDecimal": "59999"
    },
    "stock": 100,
    "brand": "Pantaloons",
    "category": "Dress",
    "subCategory": "Knee Dress",
    "imageUrl": "/uploads/1759406489878.jpg",
    "displayImageUrl": "/uploads/1759406489878.png",
    "averageRating": null,
    "storeName": "Hell Store",
    "__v": 0
  },
  {
    "_id": "68de6c0c7057e043f4831562",
    "name": "Anarkali Dress",
    "longDescription": "Elegant Anarkali Gown: Elevate your style with this stunning black Anarkali gown, perfect for a chic and graceful look.\r\nPrinted Georgette Fabric: Crafted from high-quality Georgette material with an all-over print for a fashionable touch.\r\nComfortable Fit: The gown features an elastic waistband for ease of wear and a comfortable fit.\r\nVersatile Design: Suitable for various occasions, whether it's a casual day out or a special event, this gown is a versatile choice.\r\nHand Washable: Easy to care for, this gown can be hand-washed, ensuring it stays in great condition for multiple wears.",
    "shortDescription": "Full Sleeves Floral Printed Knee Length Regular Fit and A Line Style",
    "price": {
      "$numberDecimal": "37900"
    },
    "discountPrice": {
      "$numberDecimal": "35999"
    },
    "stock": 100,
    "brand": "Georgette ",
    "category": "Dress",
    "subCategory": "Knee Dress",
    "imageUrl": "/uploads/1759407116065.jpg",
    "displayImageUrl": "/uploads/1759407116066.png",
    "averageRating": null,
    "storeName": "Hell Store",
    "__v": 0
  },
  {
    "_id": "68de6ca67057e043f4831564",
    "name": "Miss Chase Women's Square ",
    "longDescription": "Fabric: 96% Polyester 4% Elastane | Washcare: Hand Wash with Warm Water, wash dark colors separately, Do not Bleach, Dip Dry away from direct heat, Warm Iron Only\r\nPattern: Floral | Fit: Slim Fit | Sleeve: Short Sleeve | Style: Lace Overlaid | Length: Maxi | Neck: Square Neck\r\nOccasion: Party Wear, Casual Wear, Daily Wear, Evening Wear\r\nThe model is 5'9\" and she is wearing size S.\r\nThere might be slight color variation between the actual product and image shown on the screen due to photoshoot lighting.\r\n",
    "shortDescription": "Puff Sleeve Solid Lace Overlaid Ankle Length Dress (MCSS23D79-01-62-05, Black, L)",
    "price": {
      "$numberDecimal": "89900"
    },
    "discountPrice": {
      "$numberDecimal": "85999"
    },
    "stock": 100,
    "brand": "Chase ",
    "category": "Dress",
    "subCategory": "Knee dress",
    "imageUrl": "/uploads/1759407270534.jpg",
    "displayImageUrl": "/uploads/1759407270535.png",
    "averageRating": null,
    "storeName": "Hell Store",
    "__v": 0
  }
]

function Home() {
  const [angle, setAngle] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const cardCount = dresses.length;
  const stepAngle = (2 * Math.PI) / cardCount;
  const navigate = useNavigate();

  const updateIndex = (direction) => {
    setAngle((prev) =>
      direction === "next" ? prev - stepAngle : prev + stepAngle
    );
  };

  useEffect(() => {
    let index = Math.round((-angle / stepAngle)) % cardCount;
    if (index < 0) index += cardCount;
    setActiveIndex(index);
  }, [angle, stepAngle, cardCount]);

  const goToProduct = (id) => {
    navigate(`/product/${id}`);
  }

  return (
    <div className="carousel-wrapper">
      <div className="logo_container">
        <img src="/logo.png" alt="logo" />
      </div>
      <div className="explore_container">
        <p onClick={() => navigate('/allProducts')}>Explore all</p>
      </div>
      <div className="carousel">
        {dresses.map((dress, i) => {
          const theta = stepAngle * i + angle;
          const x = 350 * Math.sin(theta);
          const z = 350 * Math.cos(theta);
          const isActive = i === activeIndex;

          return (
            <div
              key={dress._id}
              className={`card ${isActive ? "active" : ""}`}
              style={{
                transform: `translateX(${x}px) translateZ(${z}px)`,
              }}
              onClick={() => goToProduct(dress._id)}
            >
              <img src={"http://localhost:5000" + dress.displayImageUrl} alt={dress.name} />
            </div>
          );
        })}
      </div>

      <div className="controls">
        <button onClick={() => updateIndex("prev")}>&lt;</button>
        <button onClick={() => updateIndex("next")}>&gt;</button>
      </div>

      <div className="details">
        <h2>{dresses[activeIndex].name}</h2>
        <p style={{color: "gray"}}>{dresses[activeIndex].shortDescription}</p>
      </div>
      
    </div>
  );
}

export default Home
