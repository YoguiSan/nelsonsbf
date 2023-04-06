import React from 'react';
import {
  Table,
  Grid,
  Row,
  Column,
} from 'pure-ui-react';

import { dependencies, devDependencies } from '../../../../package.json';

const DependenciesList = () => {
  const DependenciesRows = [];
  const DevDependenciesRows = [];

  const header = {
    name: 'Nome',
    version: 'Versão',
  };

  Object.keys(dependencies).forEach((depName) => {
    DependenciesRows.push({
      name: depName,
      version: dependencies[depName],
    });
  });

  Object.keys(devDependencies).forEach((devDepName) => {
    DevDependenciesRows.push({
      name: devDepName,
      version: devDependencies[devDepName],
    });
  });

  return (
    <main id="dependencies-page">
      <Grid>
        <Row>
          <Column
            extraSmall={12}
          >
            <Table
              striped
              title="Dependências"
              header={header}
              rows={DependenciesRows}
            />
          </Column>
        </Row>

        <Row>
          <Column
            extraSmall={12}
          >
            <Table
              striped
              title="Dependências de desenvolvimento"
              header={header}
              rows={DevDependenciesRows}
            />
          </Column>
        </Row>
      </Grid>
    </main>
  );
};

export default DependenciesList;
