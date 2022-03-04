import React from 'react';
import { Link } from 'gatsby';

import {
  Grid,
  Row,
  Column,
  Image,
} from 'pure-ui-react';

import MainContainer from './Container';

import ProfilePic from '../../assets/img/me-squared.jpg';
import WorkingMan from '../../assets/img/man-desk-job-DESKJOB0917.jpg';
import Graphs from '../../assets/img/laptop-graphs.jpg';
import ReactLogo from '../../assets/img/React.js_logo-512.png';

function Main() {
  return (
    <MainContainer>
      <Grid narrow condensed>
        <Row>
          <Column
            narrow
            condensed
            extraSmall="12"
            medium="8"
            large="8"
          >
            <Image
              alt="Nelson Salles de Barros Filho"
              src={ProfilePic}
              backgroundImage={ReactLogo}
            />
          </Column>

          <Column extraSmall="12" medium="4" large="4">
            <Row
              narrow
              condensed
            >
              <Column
                narrow
                condensed
              >
                <Link
                  to="/experiences"
                >
                  <Image
                    alt="Experiências profissionais"
                    src={WorkingMan}
                    caption="Experiências profissionais"
                  />
                </Link>

                <Link
                  to="/skills"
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
      </Grid>
    </MainContainer>
  );
}

export default Main;
