// Boat.jsx
import React, { useEffect, useState } from "react";
import Breadcrumb from "react-bootstrap/Breadcrumb";
import BoatTable from "../components/BoatTable";
import { Row, Col, Button } from "react-bootstrap";
import axios from "axios";

const Boat = () => {
  const [boatData, setBoatData] = useState([]);

  //fetch data from server
  useEffect(() => {
    axios.get("http://localhost:3005/api/Boat").then((response) => {
      console.log(response);
      setBoatData(response.data);
    });
  }, []);

  return (
    <div className="mb-4 mx-5">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Passenger</Breadcrumb.Item>
        <Breadcrumb.Item active>Passenger</Breadcrumb.Item>
      </Breadcrumb>
      
      <div className="mb-3">
        <h3>List of Boats</h3>
      </div>
      
      {/* Add Boat */}
      <Row>
        <Col md={{ span: 4, offset: 8 }} className="d-grid mb-3">
          <Button variant="success">Add Boat</Button>
        </Col>
      </Row>

      {/* Boat Table */}
      <div>
        <BoatTable boatData={boatData} />
      </div>
    </div>
  );
};

export default Boat;