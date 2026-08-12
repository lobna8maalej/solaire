import { useState } from "react";
import axios from "axios";
import "./Quote.css";

export default function Quote() {

  const [form, setForm] = useState({

    customerName: "",
    email: "",
    phone: "",
    address: "",
    serviceType: "Residential",
    estimatedConsumption: "",
    budget: "",
    message: ""

  });


  const handleChange = (e) => {

    setForm({

      ...form,

      [e.target.name]: e.target.value

    });

  };


  const handleSubmit = async (e) => {

    e.preventDefault();


    try {

      const response = await axios.post(

        "http://localhost:3000/api/quotes",

        {

          customerName: form.customerName,

          email: form.email,

          phone: form.phone,

          address: form.address,

          serviceType: form.serviceType,

          estimatedConsumption: Number(form.estimatedConsumption),

          budget: Number(form.budget),

          message: form.message

        }

      );


      console.log(response.data);


      alert(
        "✅ Votre demande de devis solaire est envoyée avec succès"
      );


      setForm({

        customerName: "",
        email: "",
        phone: "",
        address: "",
        serviceType: "Residential",
        estimatedConsumption: "",
        budget: "",
        message: ""

      });


    } catch (error) {


      console.log(error.response || error);


      alert(
        "❌ Erreur lors de l'envoi du devis"
      );


    }

  };


  return (

    <form 
      className="quote-form" 
      onSubmit={handleSubmit}
    >


      <h1>
        ☀️ Demande de devis solaire
      </h1>


      <p>
        Obtenez une estimation personnalisée pour votre installation solaire
      </p>



      <input

        type="text"

        name="customerName"

        placeholder="Nom complet"

        value={form.customerName}

        onChange={handleChange}

        required

      />



      <input

        type="email"

        name="email"

        placeholder="Email"

        value={form.email}

        onChange={handleChange}

        required

      />



      <input

        type="text"

        name="phone"

        placeholder="Téléphone"

        value={form.phone}

        onChange={handleChange}

      />



      <input

        type="text"

        name="address"

        placeholder="Adresse"

        value={form.address}

        onChange={handleChange}

      />



      <select

        name="serviceType"

        value={form.serviceType}

        onChange={handleChange}

      >

        <option value="Residential">

          Installation résidentielle

        </option>


        <option value="Commercial">

          Installation commerciale

        </option>


        <option value="Industrial">

          Installation industrielle

        </option>


      </select>




      <input

        type="number"

        name="estimatedConsumption"

        placeholder="Consommation estimée (kWh)"

        value={form.estimatedConsumption}

        onChange={handleChange}

      />




      <input

        type="number"

        name="budget"

        placeholder="Budget estimé (DT)"

        value={form.budget}

        onChange={handleChange}

      />




      <textarea

        name="message"

        placeholder="Votre message"

        value={form.message}

        onChange={handleChange}

      />




      <button type="submit">

        🚀 Demander un devis

      </button>



    </form>

  );

}