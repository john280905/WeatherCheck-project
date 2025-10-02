import React from "react";
import axios from "axios";
import CityComponent from "./Components/CityComponents";
import WeatherComponent from "./Components/WeatherComponent";
import { useState } from "react";
import weatherIcons from "./weatherIcons.json";
import { Row, Col, Card } from "react-bootstrap";
import Container from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";



function App() {
  const [city, UpdateCity] = useState("");
  const [weather, UpdateWeather] = useState("");

  const fetchWeather = async (e) => {
    e.preventDefault();
    const apiKey = "c479ac5597379a8d03919f2a89a3e838";

    try{
      const responce=await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      UpdateWeather(responce.data);
      setError("")
    }catch{
      setError("City Not Found")
      UpdateCity("")
      UpdateWeather("")
      
    }




    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    UpdateWeather(response.data);
  };

  return (
    <Container className="mt-5">
      <h1 className="text-center mt-5">Weather App</h1>
      {city && weather ? (
        <WeatherComponent weather={weather} city={city} />
      ) : (
        <CityComponent UpdateCity={UpdateCity} fetchWeather={fetchWeather} />
      )}

      {error && (
        <Modal show={true} onHide={() => setError("")}>
<Modal.Header closeButton>
<Modal.Title>Error</Modal.Title>
</Modal.Header>
<Modal.Body>{error}</Modal.Body>
<Modal.Footer>
<Button variant="secondary" onClick={() => setError("")}>
Close
</Button>
</Modal.Footer>
</Modal>
)}
    </Container>
  );
}

export default App;
