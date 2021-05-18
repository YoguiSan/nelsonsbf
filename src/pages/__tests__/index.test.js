import { shallow } from 'enzyme';
import { expectSaga } from 'redux-saga-test-plan';

import Index from '..';

describe('testes da página inicial', () => {
  const wrapper = shallow(<Index />);
  test('renderização', () => {
    expectSaga(wrapper).toBeDefined();
  });
});
