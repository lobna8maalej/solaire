import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Products.css";


export default function Products() {

  const [products, setProducts] = useState([]);

  const navigate = useNavigate();


  // ==================================================
  // RÉCUPÉRER LES PRODUITS
  // ==================================================

  useEffect(() => {

    const getProducts = async () => {

      try {

        const [
          panels,
          batteries,
          inverters
        ] = await Promise.all([

          axios.get(
            "http://localhost:3000/api/panels"
          ),

          axios.get(
            "http://localhost:3000/api/batteries"
          ),

          axios.get(
            "http://localhost:3000/api/inverters"
          )

        ]);


        // ==================================================
        // REGROUPER LES PRODUITS
        // ==================================================

        const data = [

          ...panels.data.map(item => ({
            ...item,
            category: "Panneau solaire"
          })),

          ...batteries.data.map(item => ({
            ...item,
            category: "Batterie solaire"
          })),

          ...inverters.data.map(item => ({
            ...item,
            category: "Onduleur solaire"
          }))

        ];


        setProducts(data);


      } catch (error) {

        console.log(
          "❌ Erreur récupération produits :",
          error
        );

      }

    };


    getProducts();

  }, []);


  // ==================================================
  // BOUTON COMMANDER
  // ==================================================

  const handleCommander = (product) => {

    console.log(
      "🛒 Produit sélectionné :",
      product
    );

    // Aller vers la page Contact
    navigate("/contact");

  };


  // ==================================================
  // AFFICHER LES PRODUITS
  // ==================================================

  const renderProducts = (category) => {

    return products

      .filter(
        product =>
          product.category === category
      )

      .map(product => (

        <div
          className="product-card"
          key={product._id}
        >

          {/* IMAGE */}

          <img
            src={product.image}
            alt={product.name}
            className="product-image"
          />


          {/* NOM */}

          <h2>
            {product.name}
          </h2>


          {/* MARQUE */}

          <p>
            <strong>
              Marque :
            </strong>{" "}
            {product.brand}
          </p>


          {/* PUISSANCE */}

          {product.power && (

            <p>
              <strong>
                Puissance :
              </strong>{" "}
              {product.power} W
            </p>

          )}


          {/* CAPACITÉ */}

          {product.capacity && (

            <p>
              <strong>
                Capacité :
              </strong>{" "}
              {product.capacity} Ah
            </p>

          )}


          {/* TENSION */}

          {product.voltage && (

            <p>
              <strong>
                Tension :
              </strong>{" "}
              {product.voltage} V
            </p>

          )}


          {/* TECHNOLOGIE */}

          {product.technology && (

            <p>
              <strong>
                Technologie :
              </strong>{" "}
              {product.technology}
            </p>

          )}


          {/* TYPE */}

          {product.type && (

            <p>
              <strong>
                Type :
              </strong>{" "}
              {product.type}
            </p>

          )}


          {/* RENDEMENT */}

          {product.efficiency && (

            <p>
              <strong>
                Rendement :
              </strong>{" "}
              {product.efficiency} %
            </p>

          )}


          {/* DESCRIPTION */}

          <p className="description">
            {product.description}
          </p>


          {/* PRIX */}

          <h3 className="price">
            {product.price} DT
          </h3>


          {/* STOCK */}

          <p
            className={
              product.inStock
                ? "stock available"
                : "stock unavailable"
            }
          >

            {product.inStock
              ? "✅ Disponible"
              : "❌ Rupture de stock"}

          </p>


          {/* BOUTON COMMANDER */}

          <button
            type="button"
            disabled={!product.inStock}
            onClick={() =>
              handleCommander(product)
            }
          >

            🛒 Commander

          </button>


        </div>

      ));

  };

  return (

    <div className="products-page">


      {/* TITRE */}

      <h1>
        Nos Produits
      </h1>


      {/* ==================================================
          PANNEAUX
      ================================================== */}

      <section>

        <h2>
          ☀️ Panneaux solaires
        </h2>

        <div className="products-list">

          {renderProducts(
            "Panneau solaire"
          )}

        </div>

      </section>


      {/* ==================================================
          BATTERIES
      ================================================== */}

      <section>

        <h2>
          🔋 Batteries solaires
        </h2>

        <div className="products-list">

          {renderProducts(
            "Batterie solaire"
          )}

        </div>

      </section>


      {/* ==================================================
          ONDULEURS
      ================================================== */}

      <section>

        <h2>
          ⚡ Onduleurs solaires
        </h2>

        <div className="products-list">

          {renderProducts(
            "Onduleur solaire"
          )}

        </div>

      </section>


      {/* ==================================================
          FOOTER
      ================================================== */}

      <footer>

        <h2>
          ☀️ Solar Energy
        </h2>

        <p>
          Solutions solaires modernes en Tunisie
        </p>

        <p>
          © 2026 Solar Energy
        </p>

      </footer>


    </div>

  );

}