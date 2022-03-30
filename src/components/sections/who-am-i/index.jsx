import React, { useEffect, useState } from 'react';
import {
  Grid,
  Row,
  Column,
  ProgressBar,
  Title,
  Image,
} from 'pure-ui-react';
import { obterPosicaoRolagem } from 'formatadores';

import MeAirsoft from '../../../assets/img/me-airsoft.jpg';

import { SectionsPropTypes } from '../assets/json';

import Container from './Container';

function WhoAmI({
  changeBackground,
  background,
}) {
  const [focused, setIsFocused] = useState(false);
  const [scroll, setScroll] = useState({});

  const id = 'who-am-i';

  useEffect(() => {
    document.addEventListener('scroll', () => setScroll(obterPosicaoRolagem(id)));
  }, []);

  useEffect(() => {
    if (
      scroll.scrollY > -200 && scroll.scrollY < scroll.heightElement - 500
    ) {
      setIsFocused(true);
      changeBackground(1);
    } else {
      setIsFocused(false);
    }
  }, [scroll.scrollY]);
  return (
    <Container
      id={id}
      background={background}
      focused={focused}
    >
      <Grid>
        <Row>
          <Column extraSmall={12}>
            <Title
              type="h2"
              text="Quem eu sou"
            />
          </Column>
        </Row>
        <Row>
          <Column
            extraSmall={12}
            medium={4}
          >
            <Image
              alt="Airsoft"
              src={MeAirsoft}
              // caption="Habilidades e competências"
            />
          </Column>
          <Column
            extraSmall={12}
            medium={6}
          >
            <p className={`description-myself ${focused && 'focused'}`}>
              Desenvolvedor web full stack, porém meu foco e minha paixão é o front end.
              {' '}
              Também músico amador (bastante), e praticante de airsoft desde 2015
            </p>
          </Column>
        </Row>
      </Grid>
    </Container>
  );
}

WhoAmI.propTypes = SectionsPropTypes;

export default WhoAmI;
