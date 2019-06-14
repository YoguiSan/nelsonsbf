import React from 'react';
import PropTypes from 'prop-types';

const MobileMenuButton = (props) => {
  const {
    onClick,
  } = props;
  return (
    <a role="button" onClick={onClick} id='mobile-menu'>&#9776;</a>
  );
};

MobileMenuButton.propTypes = {
  onClick: PropTypes.func.isRequired,
};

export default MobileMenuButton;
