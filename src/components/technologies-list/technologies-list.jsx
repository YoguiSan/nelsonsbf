import React from 'react';
import {
  Card,
  Grid,
  Row,
  Column,
} from 'pure-ui-react';

import technologiesList from './technologies-list.json';

export default () => {
  const technologies = [];

  technologiesList.map((tech) => technologies.push(
    <Column
      key={tech.name}
      small={12}
      medium={Math.floor(12 / (Object.keys(technologiesList).length))}
    >
      <Card
        // title={tech.name}
        // subtitle={`Versão: ${tech.version || 'Não informada'}`}
        image={
          require(`../../assets/img/${
            tech.logoUrl
              ? `${tech.logoUrl}`
              : 'no-image.jpg'
          }`).default
}
        imageAlt={tech.name}
        onClick={() => {
          if (tech.url) {
            window.location = tech.url;
          }
        }}
      >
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
    </Column>,
  ));

  return (
    <Grid>
      <Row>
        {technologies}
      </Row>
    </Grid>
  );
};
