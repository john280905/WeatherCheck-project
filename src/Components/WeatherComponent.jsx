import React from "react";
import { Container, Row, Col,Card, CardBody } from "react-bootstrap";
import weatherIcons from "../weatherIcons.json";

const weatherInfoIcons = {
  sunset: "https://cdn-icons-png.flaticon.com/512/869/869869.png",
  sunrise: "https://cdn-icons-png.flaticon.com/512/869/869869.png",
  humidity: "https://cdn-icons-png.flaticon.com/512/869/869869.png",
  wind: "https://cdn-icons-png.flaticon.com/512/869/869869.png",
  pressure: "https://cdn-icons-png.flaticon.com/512/869/869869.png",
};

const WeatherInfoComponent=(props)=>{
    const {name,value,icon}=props;
    return(
        <Col md="auto"className="d-flex flex-column align-items-center">
          <Card style={{ width: '8rem' }} className="mb-3">
          <Card.Img variant="top" src={weatherInfoIcons[name]} style={{ width: '50px', height: '50px', margin: '10px auto' }} />
          </Card>
          <Card.Body>

            <Card.Title>{name}</Card.Title>
            <Card.Text>{value}</Card.Text>
          </Card.Body>
        </Col>
    );
}

function WeatherComponent(props) {
  const { weather } = props;
  const isDay = weather?.weather[0].icon?.includes("d");
  const getTime = (timeStamp) => {
    const date = new Date(timeStamp * 1000);
    return `${date.getHours()}:${date
      .getMinutes()
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <Container className="text-center">
      <Row className="justify-content-md-center mb-4">
        <Col md="auto">
          <h2>{`${Math.floor(weather?.main?.temp)}°C | ${
            weather?.weather[0].description
          }`}</h2>
        </Col>
        <Col md="auto">
          <img
            src={weatherIcons[weather?.weather[0].icon]}
            alt="weather icon"
            style={{ width: "100px", height: "100px" }}
          />
        </Col>
      </Row>
      <Row className="justify-content-md-center mb-4">
        <Col md="auto">
          <h3>{`${weather?.name}, ${weather?.sys?.country}`}</h3>
        </Col>
      </Row>
      <h4>Weather Info</h4>
      <Row className="justify-content-md-center">
        <Col md="auto">
          <h5>
            {isDay
              ? `Sunset: ${getTime(weather?.sys?.sunset)}`
              : `Sunrise: ${getTime(weather?.sys?.sunrise)}`}
          </h5>
        </Col>
        <Col md="auto">
          <h5>Humidity: {weather?.main?.humidity}%</h5>
        </Col>
        <Col md="auto">
          <h5>Wind: {weather?.wind?.speed} m/s</h5>
        </Col>
        <Col md="auto">
          <h5>Pressure: {weather?.main?.pressure} hPa</h5>
        </Col>
      </Row>
    </Container>
  );
}

export default WeatherComponent;
