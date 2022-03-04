import React from 'react';
// import { Table, Container } from 'react-bootstrap';

import Layout from '../../components/Layout';

import { dependencies, devDependencies } from '../../../package.json';

const DependenciesList = () => {
  const DependenciesRows = [];
  const DevDependenciesRows = [];

  Object.keys(dependencies).map((depName) => DependenciesRows.push(
    <tr>
      <td>{depName}</td>
      <td>{dependencies[depName].replace('^', '')}</td>
    </tr>,
  ));

  Object.keys(devDependencies).map((devDepName) => DevDependenciesRows.push(
    <tr>
      <td>{devDepName}</td>
      <td>{devDependencies[devDepName].replace('^', '')}</td>
    </tr>,
  ));

  return (null
  /*
    <Layout>
      <main id="dependencies-page">
        <Container className="d-flex flex-wrap justify-content-around">
          <h2>Dependências</h2>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Versão</th>
              </tr>
            </thead>
            <tbody>
              {DependenciesRows}
            </tbody>
          </Table>

          <h2>Dependências de desenvolvimento</h2>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Versão</th>
              </tr>
            </thead>
            <tbody>
              {DevDependenciesRows}
            </tbody>
          </Table>
        </Container>
      </main>
    </Layout>
  */);
};

export default DependenciesList;
