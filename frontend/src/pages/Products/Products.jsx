
import { useEffect, useState } from "react";
import axios from "axios";
import "./Products.css";
import { useNavigate } from "react-router-dom";

export default function Products() {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();


  // ==========================================
  // DÉCONNEXION
  // ==========================================

  const handleLogout = () => {

    // Supprimer le token de connexion
    localStorage.removeItem("token");

    // Supprimer également l'utilisateur
    localStorage.removeItem("user");

    alert("✅ Déconnexion réussie");

    // Retour à l'accueil
    navigate("/auth");
  };


  // ==========================================
  // RÉCUPÉRER LES PRODUITS
  // ==========================================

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


        // ==========================================
        // REGROUPER LES PRODUITS
        // ==========================================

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

        console.error(
          "❌ Erreur récupération produits :",
          error
        );

      }

    };


    getProducts();

  }, []);


  // ==========================================
  // RECHERCHE / FILTRE
  // ==========================================

  const filteredProducts = products.filter(
    (product) => {

      const value = search.toLowerCase();

      return (

        product.name
          ?.toLowerCase()
          .includes(value)

        ||

        product.brand
          ?.toLowerCase()
          .includes(value)

        ||

        product.category
          ?.toLowerCase()
          .includes(value)

        ||

        product.technology
          ?.toLowerCase()
          .includes(value)

        ||

        product.type
          ?.toLowerCase()
          .includes(value)

      );

    }
  );


  // ==========================================
  // AFFICHAGE
  // ==========================================

  return (

    <div className="products-page">


      {/* ======================================
          HEADER PRODUITS
      ====================================== */}

      <div className="products-header">

        <h1>
          ☀️ Nos Produits Solaires
        </h1>


        {/* SEULEMENT DÉCONNEXION */}

        <button
          type="button"
          className="logout-btn"
          onClick={handleLogout}
        >
          🔐 Déconnexion
        </button>

      </div>


      {/* ======================================
          RECHERCHE
      ====================================== */}

      <div className="search-container">

        <input
          type="text"
          placeholder="🔍 Rechercher un panneau, une batterie ou un onduleur..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>


      {/* ======================================
          LISTE PRODUITS
      ====================================== */}

      <div className="products-list">

        {filteredProducts.map(
          (product) => (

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

              <h3>
                {product.name}
              </h3>


              {/* CATÉGORIE */}

              <p>
                <strong>
                  Catégorie :
                </strong>{" "}
                {product.category}
              </p>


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

              <p>
                {product.description}
              </p>


              {/* PRIX */}

              <h3 className="price">
                {product.price} DT
              </h3>


              {/* =================================
                  STOCK + DEVIS
              ================================= */}

              <div className="product-actions">


                <p
                  className={
                    product.inStock
                      ? "stock available"
                      : "stock unavailable"
                  }
                >

                  {product.inStock
                    ? "✅ En stock"
                    : "❌ Rupture"}

                </p>


                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={() =>
                    navigate(
                      "/quote",
                      {
                        state: {
                          product: product
                        }
                      }
                    )
                  }
                >
                  Demander un devis
                </button>


              </div>


            </div>

          )
        )}

      </div>


    </div>

  );
}

