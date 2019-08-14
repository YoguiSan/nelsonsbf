import React from 'react';
import {
  Card,
  Container,
  Col,
  Row,
} from 'react-bootstrap';

const technologiesList = require('./technologies-list.json');

const technologies = [];

for (let i = 0; i < Object.keys(technologiesList).length; i += 1) {
  technologies[i] = (
    <Col
      md={Math.floor(12 / (Object.keys(technologiesList).length))}
    >
      <Card>
        <Card.Img
          alt={technologiesList[i].name}
          src={
            require(`../../assets/img/${
              technologiesList[i].logoUrl
                ? `${technologiesList[i].logoUrl}`
                : 'no-image.ashx'
            }`)
          }
        />

          {/*
        <Card.Body>
          <Card.Title>
            {technologiesList[i].name}
          </Card.Title>
          
          <Card.Text>
            <ul>
              <li>
                <b>
                  Versão
                </b>
                {': '}
                {technologiesList[i].version || 'Não informada'}
              </li>
            </ul>
          </Card.Text>
        </Card.Body>
          */}
      </Card>
    </Col>
  );
}

export default () => (
  <Container>
    <Row className="justify-content-between">
      {technologies}
    </Row>
  </Container>
);
