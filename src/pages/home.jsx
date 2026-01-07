import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import food_illustration from "../assets/images/milhad-iPEAQ_j58Q8-unsplash-removebg-preview.png";
import bg from "../assets/images/home-background.jpg";

import assortedFirstImage from "../assets/images/davey-gravy-89R4F3MWjBY-unsplash.jpg";
import assortedSecondImage from "../assets/images/davey-gravy-M0VDTDdJfr0-unsplash.jpg";
import assortedThirdImage from "../assets/images/ivana-cajina-qYums2Qdeac-unsplash.jpg";
import assortmentIllustration from "../assets/images/getillustrations-6TEe0pw_y6g-unsplash (1).png";

import "./home.css";

function Home() {
  // -------------------------
  // REFS FOR SWIPE + SCROLL
  // -------------------------
  const scrollRef = useRef(null);
  const touchStartX = useRef(0);
  const touchMoveX = useRef(0);

  // SWIPE HANDLERS
  function handleTouchStart(e) {
    touchStartX.current = e.touches[0].clientX;
  }

  function handleTouchMove(e) {
    touchMoveX.current = e.touches[0].clientX;
  } 

  function handleTouchEnd() {
    const diff = touchStartX.current - touchMoveX.current;

    if (diff > 10 && (page + 1) * reviewPerPage < reviews.length) {
      setPage((prev) => prev + 1);
    } else if (diff < -50 && page > 0) {
      setPage((prev) => prev - 1);
    }
  }

  // BUTTON SCROLL
  function scrollLeft() {
    scrollRef.current.scrollBy({ left: -380, behavior: "smooth" });
    if (page > 0) setPage((prev) => prev - 1);
  }

  function scrollRight() {
    scrollRef.current.scrollBy({ left: 7, behavior: "smooth" });
    if ((page + 1) * reviewPerPage < reviews.length) setPage((prev) => prev + 1);
  }


  const [pageLoad, setpageLoad] = useState(false);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [openIndex, setOpenIndex] = useState(null);
  const [page, setPage] = useState(0);

  const reviewPerPage = 3;

  // PRELOAD BACKGROUND IMAGE
  useEffect(() => {
    const img = new Image();
    img.onload = () => setpageLoad(true);
    img.src = bg;
  }, []);

  // BLOCK TOUCHMOVE NAVIGATION
  useEffect(() => {
    const slider = scrollRef.current;

    function blockNavigation(e) {
      e.preventDefault();
    }

    slider.addEventListener("touchmove", blockNavigation, { passive: false });

    return () => {
      slider.removeEventListener("touchmove", blockNavigation);
    };
  }, []);

  function openList(index) {
    setOpenIndex((prev) => (prev === index ? null : index));
  }

  const homeInformation = [
    {
      title: "No subscription needed",
      content:
        "Life is complicated, dinner shouldn't be. Now you can order what you want without committing to weekly deliveries.",
    },
    {
      title: "Faster, easier meals",
      content:
        "With our new pre-made and minimal-prep meals, getting delicious food on the table couldn't be more simple.",
    },
    {
      title: "Some dedication to quality",
      content:
        "From chef-designed recipes to the freshest of fresh ingredients, we're (still) here to deliver meals you'll be proud to serve.",
    },
  ];

  const newAssortmentList = [
    {
      image: assortedFirstImage,
      mealTitle: "Meal Kits",
      mealInfo: "Classic recipes perfectly portioned.",
      buttonInfo: "Shop Meal Kits",
    },
    {
      image: assortedSecondImage,
      mealTitle: "Soups & Salads",
      mealInfo: "Tailor-made for light lunches or dinners.",
      buttonInfo: "Shop Soups and Salads",
    },
    {
      image: assortedThirdImage,
      mealTitle: "Assemble and Bake",
      mealInfo: "One-pan meals with minimal prep.",
      buttonInfo: "Shop Assemble and Bake",
    },
  ];

  const reviews = [
    { name: "Heather J.", text: "This is hands down the best meal I have ever had in my life!!!", rating: 5 },
    { name: "James W.", text: "I got home from work, changed, cooked this meal, we ate it and cleaned up all in under 45 minutes!!!!", rating: 4 },
    { name: "Laura D.", text: "My husband and I had a blast cooking together. It was easy, and there was no waste.", rating: 3 },
    { name: "Mercy O.", text: "This meal was absolutely delicious and so easy to prepare. We loved it.", rating: 5 },
    { name: "Alice Brown", text: "This was absolutely delicious and simple to make. Love it!!!", rating: 4 },
    { name: "Alice Brown", text: "Not satisfied.", rating: 2 },
  ];

  function ShowStars({ ratings }) {
    return (
      <div className="stars">
        {Array.from({ length: 5 }).map((_, index) => (
          <span
            key={index}
            className={index < ratings ? "star-showed" : "empty-star"}
          >
            ★
          </span>
        ))}
      </div>
    );
  }

  const allMeals = [ [{image: assortedFirstImage, name: "Miso Glazed Salmon", additionalInfo: "with Veggie Fried Rice", tag: "Customer Favorite", price: "$12.89/serv", time:"45 min"},
                      {image: assortedSecondImage, name: "Bang Bang Chicken", additionalInfo: "with Veggie Fried Rice", tag: "Customize it", price: "$12.89/serv", time:"45 min"},
                      {image: assortedThirdImage, name: "Maple-Sage Pork", additionalInfo: "with Veggie Fried Rice", tag: "Customize it", price: "$12.89/serv", time:"45 min"}
                      ],
                    [{image: assortedFirstImage, name: "Honey Mustard Chicken & Farro Salad", additionalInfo: "with Buttermilk Mashed Potatoes & Roasted Carrots", tag: "Customer Favorite", price: "$12.89/serv", time:"45 min"},
                     {image: assortedSecondImage, name: "Lemon Orzo & Vegetable Soup", additionalInfo: "with Veggie Fried Rice", tag: "Customer Favorite", price: "$12.89/serv", time:"45 min"},
                     {image: assortedThirdImage, name: "Apple & Goat Cheese Salad", additionalInfo: "with Veggie Fried Rice", tag: "Customer Favorite", price: "$12.89/serv", time:"45 min"}
                      ],
                    [{image: assortedFirstImage, name: "Miso Glazed Salmon", additionalInfo: "with Veggie Fried Rice", tag: "Customer Favorite", price: "$12.89/serv", time:"45 min"},
                      {image: assortedSecondImage, name: "Miso Glazed Salmon", additionalInfo: "with Veggie Fried Rice", tag: "Customer Favorite", price: "$12.89/serv", time:"45 min"},
                      {image: assortedThirdImage, name: "Miso Glazed Salmon", additionalInfo: "with Veggie Fried Rice", tag: "Customer Favorite", price: "$12.89/serv", time:"45 min"},
                    ]]
  const [mealKit, soupAndSalad, assembleAndBake] = allMeals;
  const [popUp, setPopUp] = useState(null);

  return (
    <div className={`bg ${pageLoad ? "pageLoad" : ""}`}>
      
      <div
        style={{
          background: `url(${bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexDirection: "column",
            height: "75vh",
            width: "30%",
            paddingLeft: "60px",
          }}
        >
          <h1 style={{ color: "#162F79", fontSize: "40px" }}>
            The meal kit that puts quality first
          </h1>
          <Link
            to=""
            style={{
              backgroundColor: "#162F79",
              color: "white",
              textDecoration: "none",
              padding: "13px",
              width: "220px",
              textAlign: "center",
              marginTop: "25px",
              borderRadius: "27px",
            }}
          >
            GET $110 OFF NOW
          </Link>
        </div>
      </div>

      {/* MIDDLE SECTION */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          height: "420px",
          padding: "0 150px",
          backgroundColor: "#EEEFE6",
        }}
      >
        <div style={{ width: "55%", marginTop: "90px" }}>
          <div
            style={{
              fontSize: "33px",
              fontFamily: "Triodion",
              lineHeight: "37px",
            }}
          >
            Over the years, we've shipped more than 530 million meal kits. Now,
            we're making Blue Apron more convenient than ever.
          </div>
          <div>
            <img
              src={food_illustration}
              alt=""
              style={{ width: "130px", padding: "20px 0 0 0" }}
            />
          </div>
        </div>

        <div style={{ width: "400px", margin: "70px auto" }}>
          {homeInformation.map((element, index) => (
            <div
              key={index}
              style={{
                borderBottom: "1.2px solid #c3c3c3ff",
                padding: "10px 0",
              }}
            >
              <div
                onClick={() => openList(index)}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  cursor: "pointer",
                  fontSize: "22px",
                  padding: "15px 0",
                }}
              >
                <span>{element.title}</span>
                <span style={{ fontWeight: "400" }}>
                  {openIndex === index ? "-" : "+"}
                </span>
              </div>

              {openIndex === index && (
                <div style={{ marginTop: "8px" }}>{element.content}</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ASSORTMENT */}
      <div style={{ backgroundColor: "#D2DDFC" }}>
        <div className="assortment-heading" style={{ padding: "0 0 0 150px" }}>
          <p>NEW ASSORTMENT</p>
          <h2>More easy ways to get dinner on the table</h2>
          <Link to="" style={{ fontSize: "20px", color: "#275BDE" }}>
            Browse the full menu
          </Link>
        </div>

        <div style={{ position: "relative", height: "645px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              padding: "40px 130px 0 130px",
              height: "550px",
              position: "relative",
            }}
          >
            {newAssortmentList.map((element, index) => {
              let shiftClass = "";

              if (hoverIndex !== null) {
                if (index < hoverIndex) shiftClass = "shift-left";
                if (index > hoverIndex) shiftClass = "shift-right";
              }

              return (
                <div
                  key={index}
                  className={`card ${
                    hoverIndex === index ? "active" : ""
                  } ${shiftClass}`}
                  style={{
                    position: "relative",
                    width: "290px",
                    cursor: "pointer",
                  }}
                  onMouseEnter={() => setHoverIndex(index)}
                  onMouseLeave={() => setHoverIndex(null)}
                >
                  <div
                    className="image-wrapper"
                    style={{
                      width: "290px",
                      height: "313px",
                      backgroundColor: "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      pointerEvents: "none",
                    }}
                  >
                    <img
                      style={{
                        width: "90%",
                        height: "280px",
                        borderRadius: "10px",
                        transition: "transform 0.4s ease",
                        objectFit: "cover",
                      }}
                      src={element.image}
                    />
                  </div>

                  <div className="meal-title">{element.mealTitle}</div>

                  {(hoverIndex === null || hoverIndex === index) && (
                    <div
                      style={{
                        fontFamily: "Triodion",
                        fontSize: "25px",
                        lineHeight: "30px",
                      }}
                    >
                      {element.mealInfo}
                    </div>
                  )}

                  <Link
                    to=""
                    style={{
                      position: "absolute",
                      bottom:
                        hoverIndex === null
                          ? "10px"
                          : hoverIndex === index
                          ? "10px"
                          : "85px",
                      transition: "bottom 0.3s",
                      padding: "10px",
                      backgroundColor: "white",
                      cursor: "pointer",
                      textDecoration: "none",
                      borderRadius: "20px",
                      border: "1px solid #1850DC",
                      color: "#275BDE",
                    }}
                    className="assortment-buttons"
                  >
                    {element.buttonInfo}
                  </Link>
                </div>
              );
            })}
          </div>

          <div style={{ position: "absolute", right: "60px", top: "29rem" }}>
            <img
              src={assortmentIllustration}
              alt=""
              style={{ width: "200px" }}
            />
          </div>
        </div>
      </div>

      <div style={{ backgroundColor: "#ECB145", padding: "50px 0 70px 45px" }}>
        <div
          className="reviews"
          style={{ padding: "20px 90px 40px 120px" }}
        >
          <p>Over 50,000 5-star reviews</p>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <h2>What customers are saying</h2>
        {/* ⭐⭐⭐ REVIEWS SECTION — SWIPE + ARROWS ⭐⭐⭐ */}
            {/* ARROW BUTTONS */}
            <div>
              <button disabled={page === 0} onClick={scrollLeft}>
                ←
              </button>
              <button
                style={{ backgroundColor: "white" }}
                disabled={(page + 1) * reviewPerPage >= reviews.length}
                onClick={scrollRight}
              >
                →
              </button>
            </div>
          </div>
        </div>

        {/* WRAPPER WITH SWIPE + REF */}
        <div
          style={{ width: "100%", overflow: "hidden", padding:"0 10px" }}
          ref={scrollRef}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            style={{
              display: "flex",
              width: `${reviews.length * (387 + 25)}px`,
              transition: "transform 0.3s ease",
              transform: `translateX(-${page * (387 + 25) * 3}px)`,
            }}
          >
            {reviews.map((element, index) => (
              <div className="review-container"
                key={index}
                style={{
                  width: "386.6px",
                  height: "410px",
                  backgroundColor: "white",
                  borderRadius: "23px",
                  marginRight: "25px",
                  padding:"0 35px",
                  border: "1px solid black",
                }}
              >
                <ShowStars ratings={element.rating} />
                <div className="review-text" style={{height:"290px"}}>{element.text}</div>
                <div className="review-name">{element.name}</div>
              </div>
            ))}
          </div>
        </div>
        </div>
        <div style={{backgroundColor:"#FSF2EA"}}>
          <div className="meals" style={{display:"flex", flexDirection:"column", alignItems:"center"}}>
            <p style={{margin:"70px 0 0 0"}}>100+ meals to choose from</p>
            <Link style={{padding: "10px",
                      backgroundColor: "white",
                      cursor: "pointer",
                      textDecoration: "none",
                      borderRadius: "20px",
                      border: "1px solid #1850DC",
                      color: "#275BDE"}} to="">Browse the full menu</Link>
          </div>
          <div style={{padding:"0 150px"}}>
          <div className="meal-title" style={{display:"flex", justifyContent:"space-between"}}>
            <div>Meal Kits</div>
            <Link className="meal-title-link">See all</Link>
          </div>
          <div style={{display:"flex", justifyContent:"space-between", borderBottom:"1.5px solid black", padding:"0 0 40px 0"}}>
              {mealKit.map((element, index) => 
                (<div key={index} className="meal-kits-info" onMouseEnter={() => setHoverIndex(index)} onMouseLeave={() => setHoverIndex(null)} style={{position:"relative"}}>
                  <div style={{width:"300px", height:"330px"}}><img src={element.image} style={{width:"100%", objectFit:"cover", height:"330px", borderRadius:"20px"}} alt="" /></div>
                  <div>{element.tag}</div>
                  <div>{element.name}</div>
                  <div>{element.additionalInfo}</div>
                  <div>{element.price} <span>{element.time}</span></div>
                {hoverIndex === index && (<button onClick={() => setPopUp({ section:"mealKit", index})} style={{position:"absolute", 
                      padding: "10px 19px",
                      backgroundColor: "#1850DC",
                      cursor: "pointer",
                      textDecoration: "none",
                      borderRadius: "20px",
                      fontSize:"12px",
                      color: "white",
                      border:"none",
                      outline:"none",
                      bottom: 120, right:10}}>Add to cart</button>)}
                {popUp?.section === "mealKit" && popUp.index === index && (
                  <div style={{
                      position: "fixed",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      background: "rgba(0, 0, 0, 0.5)",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      zIndex: 9999,
                  }}
                  onClick={() => setPopUp(null)} // close when clicking background
                 >
                  <div
                  style={{
                      background: "white",
                      padding: "30px",
                      borderRadius: "15px",
                      width: "400px",
                    }}
                   onClick={(e) => e.stopPropagation()} // don't close when clicking inside
                  >
                  <h2>{element.name}</h2>
                  <p>{element.tag}</p>
                  </div>
                  </div>
                )}
                </div>)
              )}
          </div>
          </div>
          <div style={{padding:"0 150px"}}>
          <div className="meal-title" style={{display:"flex", justifyContent:"space-between", margin:"0"}}>
            <div>Soups & Salad</div>
            <Link className="meal-title-link">See all</Link>
          </div>
          <div style={{display:"flex", justifyContent:"space-between", borderBottom:"1.5px solid black", padding:"0 0 40px 0"}}>
              {soupAndSalad.map((element, index) => 
                (<div key={index} className="meal-kits-info" onMouseEnter={() => setHoverIndex({ section : "soups", index})} onMouseLeave={() => setHoverIndex(null)} style={{position:"relative", width:"300px"}}>
                  <div style={{width:"300px", height:"330px"}}><img src={element.image} style={{width:"100%", objectFit:"cover", height:"330px", borderRadius:"20px"}} alt="" /></div>
                  <div>{element.tag}</div>
                  <div>{element.name}</div>
                  <div>{element.additionalInfo}</div>
                  <div>{element.price} <span>{element.time}</span></div>
                {hoverIndex?.section === "soups" && hoverIndex.index === index && (<button onClick={() => setPopUp({ section : "soups", index})} style={{position:"absolute", 
                      padding: "10px 19px",
                      backgroundColor: "#1850DC",
                      cursor: "pointer",
                      textDecoration: "none",
                      borderRadius: "20px",
                      fontSize:"12px",
                      color: "white",
                      border:"none",
                      outline:"none",
                      bottom: 120, right:10}}>Add to cart</button>)}
                {popUp?.section === "soups" && popUp.index === index && (
                  <div style={{
                      position: "fixed",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      background: "rgba(0, 0, 0, 0.5)",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      zIndex: 9999,
                  }}
                  onClick={() => setPopUp(null)} // close when clicking background
                 >
                  <div
                  style={{
                      background: "white",
                      padding: "30px",
                      borderRadius: "15px",
                      width: "400px",
                    }}
                   onClick={(e) => e.stopPropagation()} // don't close when clicking inside
                  >
                  <h2>{element.name}</h2>
                  <p>{element.tag}</p>
                  </div>
                  </div>
                )}
                </div>)
              )}
          </div>
          </div>
          <div style={{padding:"0 150px"}}>
          <div className="meal-title" style={{display:"flex", justifyContent:"space-between", margin:"0"}}>
            <div>Assemble & Bake</div>
            <Link className="meal-title-link">See all</Link>
          </div>
          <div style={{display:"flex", justifyContent:"space-between", borderBottom:"1.5px solid black", padding:"0 0 40px 0"}}>
              {assembleAndBake.map((element, index) => 
                (<div key={index} className="meal-kits-info" onMouseEnter={() => setHoverIndex(index)} onMouseLeave={() => setHoverIndex(null)} style={{position:"relative"}}>
                  <div style={{width:"300px", height:"330px"}}><img src={element.image} style={{width:"100%", objectFit:"cover", height:"330px", borderRadius:"20px"}} alt="" /></div>
                  <div>{element.tag}</div>
                  <div>{element.name}</div>
                  <div>{element.additionalInfo}</div>
                  <div>{element.price} <span>{element.time}</span></div>
                  {hoverIndex === index && (<button onClick={() => setPopUp(index)} style={{position:"absolute", 
                      padding: "10px 19px",
                      backgroundColor: "#1850DC",
                      cursor: "pointer",
                      textDecoration: "none",
                      borderRadius: "20px",
                      fontSize:"12px",
                      color: "white",
                      border:"none",
                      outline:"none",
                      bottom: 120, right:10}}>Add to cart</button>)}
                {popUp === index && (
                  <div style={{
                      position: "fixed",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      background: "rgba(0, 0, 0, 0.5)",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      zIndex: 9999,
                  }}
                  onClick={() => setPopUp(null)} // close when clicking background
                 >
                  <div
                  style={{
                      background: "white",
                      padding: "30px",
                      borderRadius: "15px",
                      width: "400px",
                    }}
                   onClick={(e) => e.stopPropagation()} // don't close when clicking inside
                  >
                  <h2>{element.name}</h2>
                  <p>{element.tag}</p>
                  </div>
                  </div>
                )}
                </div>))}
                
              
          </div>
          </div>
        </div>
    </div>
  );
}

export default Home;
