import React from 'react';

const FallbackComponent = ({ error, componentStack, resetErrorBoundary }) => (
  <article id="fallback-component">
    <h1 id="error-title">Ocorreu um erro na aplicação</h1>
    <p id="error-info">{error.message}</p>
    <button type="button" onClick={() => resetErrorBoundary}>
      Voltar
    </button>
  </article>
);

export default FallbackComponent;
