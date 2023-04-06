import { shallow } from 'enzyme';

import Index from '..';

describe('testes da página inicial', () => {
  const wrapper = shallow(<Index />);
  test('renderização', () => {
    expect(wrapper).toBeDefined();
  });
});
