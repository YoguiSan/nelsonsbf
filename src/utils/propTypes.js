import {
  /*
  arrayOf,
  number,
  objectOf,
  oneOf,
  */
  shape,
  string,
} from 'prop-types';

const propTypes = shape({
  contact: shape({
    message: string,
  }).isRequired,
  interface: shape({
    message: string,
  }),
});

propTypes.defaultProps = {

};

export default propTypes;
