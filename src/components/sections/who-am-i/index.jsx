import React from 'react';
import {
  Grid,
  Row,
  Column,
  Title,
  Carousel,
  Image,
} from 'pure-ui-react';

import MeLongHair from '../../../assets/img/31166831_1659875534066724_3903317199572184139_n.jpg';

import MeAirsoft1 from '../../../assets/img/airsoft/me-airsoft.jpg';
import Ronin1 from '../../../assets/img/airsoft/17903605_1290053994382215_6721125404542805732_n.jpg';
import RoninTraining from '../../../assets/img/airsoft/64790133_2300883809965890_4350148967099531264_n.jpg';
import WithAK1 from '../../../assets/img/airsoft/62362387_2279021045485500_3098260158883561472_n.jpg';
import WithM41 from '../../../assets/img/airsoft/44164411_1905926452794963_2923253263912402944_n.jpg';
import Ops1 from '../../../assets/img/airsoft/44054646_1905926366128305_2361812841171779584_n.jpg';

import { SectionPropTypes } from '../assets/json';

import Container from './Container';

function WhoAmI({
  id,
  focused,
  background,
}) {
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
              Dev, ex cabeludo, metaleiro e ouvinte de música de doido, amante de pets, gamer, jogador de airsoft. 
              Sou desenvolvedor web full stack desde 2018, porém meu foco e minha paixão é o front end. 
              Ah, e desde junho/novembro de 2021 um homem casado (sim, eu tenho duas datas de casamento para comemorar, 
              e sim, é com a mesma pessoa, essa mulher maravilhosa ao meu lado e que eu amo demais).
            </p>
          </Column>
        </Row>
        <Row>
          <Column
            extraSmall={12}
            medium={
              focused
                ? 8
                : 0
            }
          >
            <p className={`description ${focused && 'focused'}`}>
              Praticante de airsoft desde 2015, e um grande amante do esporte. 
              Nele, fiz mais que amigos, formei mais uma família.
            </p>
          </Column>
          <Column
            extraSmall={12}
            medium={
              focused
                ? 4
                : 6
            }
          >
            {
              focused && (
                <Carousel
                  images={images}
                />
              )
            }
          </Column>
        </Row>
      </Grid>
    </Container>
  );
}

WhoAmI.propTypes = SectionPropTypes;

export default WhoAmI;
