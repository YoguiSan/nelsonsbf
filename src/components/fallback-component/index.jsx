import React from 'react';
import { string, shape } from 'prop-types';

import Container from './Container';
import { func } from 'prop-types';

const FallbackComponent = ({ error, componentStack, resetErrorBoundary }) => (
  <Container id="fallback-component">
    <h1 id="error-title">Ocorreu um erro na aplicação</h1>
    <p id="error-info">{error.message}</p>
    <p id="error-stack">{componentStack}</p>
    <button
      type="button"
      onClick={() => resetErrorBoundary}
    >
      Voltar
    </button>
  </Container>
);

FallbackComponent.propTypes = {
  error: shape({
    message: string.isRequired,
  }).isRequired,
  componentStack: shape({}).isRequired,
  resetErrorBoundary: func.isRequired,
};

export default FallbackComponent;
