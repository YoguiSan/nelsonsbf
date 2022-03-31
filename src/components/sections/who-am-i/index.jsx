import React, { useEffect, useState } from 'react';
import {
  Grid,
  Row,
  Column,
  Title,
  Carousel,
  Image,
} from 'pure-ui-react';
import { obterPosicaoRolagem } from 'formatadores';

import MeLongHair from '../../../assets/img/31166831_1659875534066724_3903317199572184139_n.jpg';

import MeAirsoft1 from '../../../assets/img/airsoft/me-airsoft.jpg';
import Ronin1 from '../../../assets/img/airsoft/17903605_1290053994382215_6721125404542805732_n.jpg';
import RoninTraining from '../../../assets/img/airsoft/64790133_2300883809965890_4350148967099531264_n.jpg';
import WithAK1 from '../../../assets/img/airsoft/62362387_2279021045485500_3098260158883561472_n.jpg';
import WithM41 from '../../../assets/img/airsoft/44164411_1905926452794963_2923253263912402944_n.jpg';
import Ops1 from '../../../assets/img/airsoft/44054646_1905926366128305_2361812841171779584_n.jpg';

import { SectionsProptypes } from '../assets/json';

import Container from './Container';

function WhoAmI({
  changeBackground,
  background,
}) {
  const [focused, setIsFocused] = useState(false);
  const [scroll, setScroll] = useState({});

  const id = 'who-am-i';

  const images = [{
    alt: '',
    src: Ronin1,
  }, {
    alt: '',
    src: MeAirsoft1,
  }, {
    alt: '',
    src: RoninTraining,
  }, {
    alt: '',
    src: WithAK1,
  }, {
    alt: '',
    src: WithM41,
  }, {
    alt: '',
    src: Ops1,
  }];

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
            medium={
              focused
                ? 6
                : 8
            }
          >
            <Image
              alt=""
              src={MeLongHair}
            />
          </Column>
          <Column
            extraSmall={12}
            medium={
              focused
                ? 6
                : 0
            }
          >
            <p className={`description ${focused && 'focused'}`}>
              Dev, ex cabeludo, metaleiro e ouvinte de música de doido, amante de pets, gamer, jogador de airsoft. Sou desenvolvedor web full stack desde 2018, porém meu foco e minha paixão é o front end.
            </p>
          </Column>
        </Row>
        <Row>
          <Column
            extraSmall={12}
            medium={
              focused
                ? 7
                : 0
            }
          >
            <p className={`description ${focused && 'focused'}`}>
              Praticante de airsoft desde 2015, e um grande amante do esporte. Nele, fiz mais que amigos, formei mais uma família.
            </p>
          </Column>
          <Column
            extraSmall={12}
            medium={
              focused
                ? 5
                : 6
            }
          >
            <Carousel
              images={images}
            />
          </Column>
        </Row>
      </Grid>
    </Container>
  );
}

WhoAmI.propTypes = SectionsProptypes;

export default WhoAmI;
