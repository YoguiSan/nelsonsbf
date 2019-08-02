import React from 'react';
import {
  Card,
  Container,
} from 'react-bootstrap';

const technologiesList = require('./technologies-list.json');

const technologies = [];

for (let i = 0; i < Object.keys(technologiesList).length; i += 1) {
  technologies[i] = (
    <Card>
      <Card.Img></Card.Img>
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
    </Card>
  );
}

export default () => (
  <Container>

  </Container>
);
