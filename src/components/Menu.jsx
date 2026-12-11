
import React from "react";
import "./Menu.css";

function Menu() {

  const menuItems = [
    {
      id: 1,
      name: "Grilled Salmon",
      category: "MAIN COURSE",
      description: "Fresh salmon with herbs and seasonal vegetables.",
      price: "₹450",
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600"
    },
    {
      id: 2,
      name: "Creamy Pasta",
      category: "ITALIAN",
      description: "Delicious creamy pasta with parmesan cheese.",
      price: "₹320",
      image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600"
    },
    {
      id: 3,
      name: "Classic Burger",
      category: "FAST FOOD",
      description: "Juicy burger with fresh lettuce and cheese.",
      price: "₹280",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
    },
    {
      id: 4,
      name: "Chocolate Dessert",
      category: "DESSERT",
      description: "Rich chocolate dessert with a smooth finish.",
      price: "₹220",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600"
    }
  ];

  return (
    <section className="menu-section" id="menu">

      {/* Section Heading */}
      <div className="menu-heading">
        <span className="menu-tag">OUR MENU</span>

        <h2>
          Discover Our <span>Delicious</span> Menu
        </h2>

        <p>
          Explore our carefully prepared dishes,
          made with fresh ingredients and love.
        </p>
      </div>

      {/* Menu Cards */}
      <div className="menu-container">

        {menuItems.map((item) => (
          <div className="menu-card" key={item.id}>

            <div className="menu-card-image">
              <img src={item.image} alt={item.name} />
            </div>

            <div className="menu-card-content">

              <span className="menu-category">
                {item.category}
              </span>

              <div className="menu-title-price">
                <h3>{item.name}</h3>
                <span className="menu-price">
                  {item.price}
                </span>
              </div>

              <p>{item.description}</p>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Menu;
