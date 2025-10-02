import React from "react";
import {
  Container,
  Form,
  Button,
  Image,
  Row,
  Col,
  Card,
} from "react-bootstrap";

function CityComponents({ fetchWeather, updateCity }) {
  return (
    
      <Row>
        <col md={4}>
        </col>
        <Col md={4}>
        <Card>
        <Container style={{ padding: "25px" }}>
        <Row className="justify-content-md-center">
          <Col md="auto">
            <Image src="/icons/perfect-day.svg" roundedCircle />
          </Col>
        </Row>
        <Row className="justify-content-md-center">
          <Col md="auto" className="text-center">
            <h2>Find Weather of your city</h2>
          </Col>
        </Row>
        <Form onSubmit={fetchWeather}>
          <Form.Group controlId="cityInput">
            <Form.Control
              type="text"
              placeholder="City"
              onChange={(e) => updateCity(e.target.value)}
            />
          </Form.Group>
          <Button variant="primary" type="submit" className="w-100 mt-2">
            Search
          </Button>
        </Form>
      </Container>
        </Card>
        </Col>
        <Col md={4}>
        </Col>
      </Row>
  );
}

export default CityComponents;
