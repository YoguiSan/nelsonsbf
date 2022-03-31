import React, { useEffect, useState } from 'react';
import { Link } from 'gatsby';
import { obterPosicaoRolagem } from 'formatadores';

import {
  Grid,
  Row,
  Column,
  Image,
} from 'pure-ui-react';

import Skills from '../../components/sections/skills';
import Contact from '../../components/sections/contact';

import MainContainer from './Container';

import ProfilePic from '../../assets/img/me-squared.jpg';
import WorkingMan from '../../assets/img/man-desk-job-DESKJOB0917.jpg';
import Graphs from '../../assets/img/laptop-graphs.jpg';
import ReactLogo from '../../assets/img/React.js_logo-512.png';
import WhoAmI from '../../components/sections/who-am-i';

function Main() {
  const [scroll, setScroll] = useState({
    scrollYWindow: 0,
    scrollXWindow: 0,
  });

  const [selectedColors, setSelectedColors] = useState(0);

  const backgrounds = [
    'white',
    '#fff2db',
    '#edf4ff',
    '#fff7e6',
    '#f0ffed',
  ];

  const fontColors = [
    'black',
    '#df1cab',
    '#de2124',
  ];

  useEffect(() => {
    document.addEventListener('scroll', () => {
      const currentScroll = obterPosicaoRolagem();

      setScroll(currentScroll);
    });
  }, []);

  const {
    scrollYWindow,
    heightWindow,
  } = scroll;

  return (
    <MainContainer
      background={backgrounds[Math.floor(scrollYWindow / heightWindow)]}
      fontColor={fontColors[Math.floor(scrollYWindow / heightWindow)]}
    >
      <Grid>
        <div id="cover-images-container">
          <Row>
            <Column
              narrow
              condensed
              extraSmall="12"
              medium="9"
              large="9"
            >
              <Link
                to="#who-am-i"
              >
                <Image
                  alt="Nelson Salles de Barros Filho"
                  src={ProfilePic}
                  backgroundImage={ReactLogo}
                />
              </Link>
            </Column>

            <Column extraSmall="12" medium="3" large="3">
              <Row
                narrow
                condensed
              >
                <Column
                  narrow
                  condensed
                >
                  <Link
                    to="#experiences"
                  >
                    <Image
                      alt="Experiências profissionais"
                      src={WorkingMan}
                      caption="Experiências profissionais"
                    />
                  </Link>

                  <Link
                    to="#skills"
                  >
                    <Image
                      alt="Habilidades e competências"
                      src={Graphs}
                      caption="Habilidades e competências"
                    />
                  </Link>
                </Column>
              </Row>
            </Column>
          </Row>
        </div>
      </Grid>
      <WhoAmI
        changeBackground={setSelectedColors}
        background={backgrounds[selectedColors]}
      />
      <Skills
        changeBackground={setSelectedColors}
        background={backgrounds[selectedColors]}
      />
      <Contact
        changeBackground={setSelectedColors}
        background={backgrounds[selectedColors]}
      />
    </MainContainer>
  );
}

export default Main;
