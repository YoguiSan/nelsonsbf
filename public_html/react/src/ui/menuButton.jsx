import React from 'react';
import PropTypes from 'prop-types';

const MenuButton = (props) => {
  const { href, name } = props;
  return (
    <li>
      <a href={href}>{ name }</a>
    </li>
  );
};

MenuButton.propTypes = {
  href: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
};

export default MenuButton;
