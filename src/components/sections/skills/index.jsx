import React, { useEffect, useState } from 'react';
import {
  Grid,
  Row,
  Column,
  ProgressBar,
  Title,
} from 'pure-ui-react';
import { obterPosicaoRolagem } from 'formatadores';

import SkillsContainer from './Container';

import ScreenIcon from '../../../assets/img/screen.svg';
import ServerIcon from '../../../assets/img/server.svg';
import GraphicsIcon from '../../../assets/img/paintbrush.svg';

import skillsList from './skills.json';

import { SectionsPropTypes } from '../assets/json';

function Skills({
  changeBackground,
  background,
}) {
  const {
    0: {
      web: {
        frontend,
        backend,
      },
    },
    1: {
      graphics,
    },
  } = skillsList;

  const id = 'skills';

  const [focused, setIsFocused] = useState(false);
  const [scroll, setScroll] = useState({});

  function sort(inputs) {
    const inputComponent = [];

    inputs.map((input) => {
      let type;
      if (input.level < 30) type = 'fatal';
      if (input.level < 50) type = 'error';
      else if (input.level < 70) type = 'warning';
      else if (input.level < 80) type = 'info';
      else if (input.level >= 80) type = 'success';

      inputComponent.push(
        <Column extraSmall={12}>
          <Title
            type="h4"
            text={input.name}
          />
          <ProgressBar
            progress={focused ? input.level : 0}
            type={type}
          />
        </Column>,
      );
      return input;
    });

    return inputComponent;
  }

  useEffect(() => {
    document.addEventListener('scroll', () => setScroll(obterPosicaoRolagem(id)));
  }, []);

  useEffect(() => {
    if (
      scroll.scrollY > -200 && scroll.scrollY < scroll.heightElement - 500
    ) {
      setIsFocused(true);
      changeBackground(2);
    } else {
      setIsFocused(false);
    }
  }, [scroll.scrollY]);

  const frontendComponent = sort(frontend);
  const backendComponent = sort(backend);
  const graphicsComponent = sort(graphics);

  const iconProps = {
    iconWidth: 3,
    iconHeight: 3,
    iconPosition: 'left',
    unit: 'rem',
  };

  return (
    <SkillsContainer
      id={id}
      focused={focused}
      background={background}
    >
      <Grid>
        <Row>
          <Column extraSmall={12}>
            <Title type="h2" text="Habilidades" />
          </Column>
        </Row>
        <Row>
          <Column
            extraSmall={12}
            small={12}
            medium={6}
          >
            <Title
              {...iconProps}
              type="h3"
              text="Frontend"
              icon={ScreenIcon}
            />
            {frontendComponent}
          </Column>
          <Column
            extraSmall={12}
            small={12}
            medium={6}
          >
            <Title
              {...iconProps}
              type="h3"
              text="Backend"
              icon={ServerIcon}
            />
            {backendComponent}
          </Column>
        </Row>
      </Grid>
      <Grid>
        <Row>
          <Title
            type="subtitle"
            text="Gráficos"
            icon={GraphicsIcon}
            {...iconProps}
          />
        </Row>
        <Row>
          <Column
            extraSmall={12}
            small={12}
            medium={6}
          >
            {graphicsComponent}
          </Column>
          <Column
            extraSmall={0}
            small={0}
            medium={6}
          />
        </Row>
      </Grid>
    </SkillsContainer>
  );
}

Skills.propTypes = SectionsPropTypes;

export default Skills;
