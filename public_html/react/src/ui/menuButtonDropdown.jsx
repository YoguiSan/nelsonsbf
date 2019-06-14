import React from 'react';
import PropTypes from 'prop-types';

class MenuButtonDropdown extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showDropdown: false,
    };
    const {
      hrefList,
    } = this.props;
    this.toggleDropdown = this.toggleDropdown.bind(this);
    const keys = Object.keys(hrefList);
    this.list = [];
    for (let i = 0; i < keys.length; i += 1) {
      this.list[i] = <li><a href={hrefList[keys[i]]}>{ keys[i] }</a></li>;
    }
  }

  toggleDropdown() {
    const {
      showDropdown,
    } = this.state;

    this.setState({
      showDropdown: !showDropdown,
    });
  }

  render() {
    const {
      showDropdown,
    } = this.state;

    const {
      name,
    } = this.props;

    return (
      <li>
        <a href="#" onClick={ this.toggleDropdown }>{ name }</a>
        { showDropdown ? <ul>{ this.list }</ul> : null }
      </li>
    );
  }
}

MenuButtonDropdown.propTypes = {
  name: PropTypes.string.isRequired,
  hrefList: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default MenuButtonDropdown;
