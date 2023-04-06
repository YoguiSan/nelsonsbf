import React from 'react';
import {
  Grid,
  Row,
  Column,
  Image,
} from 'pure-ui-react';
import { Link } from 'gatsby';
import ProfilePic from '../../../assets/img/me-squared.jpg';
/*
import WorkingMan from '../../../assets/img/man-desk-job-DESKJOB0917.jpg';
import Graphs from '../../../assets/img/laptop-graphs.jpg';
*/
import ReactLogo from '../../../assets/img/React.js_logo-512.png';

import Container from './Container';

import { SectionPropTypes } from '../assets/json';

function PageStart({
  id,
  focused,
  background,
}) {
  return (
    <Container
      id={id}
      focused={focused}
      background={background}
    >
      <Grid>
        <Row>
          <Column
            narrow
            condensed
            extraSmall={12}
            // medium={8}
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

          {/*
            <Column
              extraSmall={12}
              medium={4}
            >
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
          */}
        </Row>
      </Grid>
    </Container>
  );
}

PageStart.propTypes = SectionPropTypes;

export default PageStart;
