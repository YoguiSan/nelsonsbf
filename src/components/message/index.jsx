import React from 'react';
import Container from './Container';

const Message = (props) => {
  const { text, type, timeout } = props;

  return (
    <Container
      id="NSBFMessage"
      key="NSBFMessage"
      className={type}
    >
      <p>{text}</p>
    </Container>
  );
}