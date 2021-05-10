import React from 'react';
import {
  Card,
  Container,
  Col,
  Row,
} from 'react-bootstrap';

const technologiesList = require('./technologies-list.json');

export default () => {
  const technologies = [];

  technologiesList.map(tech => technologies.push(
    <Col
      md={Math.floor(12 / (Object.keys(technologiesList).length))}
    >
      <Card>
        <Card.Img
          alt={tech.name}
          src={
            require(`../../assets/img/${
              tech.logoUrl
                ? `${tech.logoUrl}`
                : 'no-image.jpg'
            }`).default
          }
          onClick={() => {
            if (tech.url) {
              window.location = tech.url;
            }
          }}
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
    </Col>,
  ));

  return (
    <Container>
      <Row className="justify-content-between">
        {technologies}
      </Row>
    </Container>
  );
};
