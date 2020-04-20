import React from 'react';

const Message = (props) => {
  const { text, type, timeout } = props;

  return (
    <div
      id="NSBFMessage"
      key="NSBFMessage"
      className={type}
    >
      <p>{text}</p>
    </div>
  );
}