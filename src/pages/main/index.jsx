import React, { useEffect, useState } from 'react';
import { obterPosicaoRolagem } from 'formatadores';

import SectionContainer from '../../components/sections';
import PageStart from '../../components/sections/pageStart';
import WhoAmI from '../../components/sections/who-am-i';
import Skills from '../../components/sections/skills';
import Experiences from '../../components/sections/experiences';
import Contact from '../../components/sections/contact';

import MainContainer from './Container';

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
    '#f8ffe3',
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
      <SectionContainer
        id="start"
        changeBackground={setSelectedColors}
        backgroundIndex={0}
        background={backgrounds[selectedColors]}
        component={<PageStart />}
      />
      <SectionContainer
        id="who-am-i"
        changeBackground={setSelectedColors}
        backgroundIndex={1}
        background={backgrounds[selectedColors]}
        component={<WhoAmI />}
        nextSection="skills"
      />
      <SectionContainer
        id="skills"
        changeBackground={setSelectedColors}
        backgroundIndex={2}
        background={backgrounds[selectedColors]}
        component={<Skills />}
        nextSection="experiences"
      />
      <SectionContainer
        id="experiences"
        changeBackground={setSelectedColors}
        backgroundIndex={3}
        background={backgrounds[selectedColors]}
        component={<Experiences />}
        nextSection="contact"
      />
      <SectionContainer
        id="contact"
        changeBackground={setSelectedColors}
        backgroundIndex={4}
        background={backgrounds[selectedColors]}
        component={<Contact />}
        nextSection="start"
        nextSectionText="Topo"
      />
    </MainContainer>
  );
}

export default Main;
