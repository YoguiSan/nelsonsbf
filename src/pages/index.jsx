import React from 'react';
import { Grid, Title } from 'pure-ui-react';

import Config from '../config';

const { homepage } = Config;

function Index() {
  window.location = homepage;

  return (
    <Grid>
      <Title>Redirecionando para a homepage...</Title>
    </Grid>
  );
}

export default Index;
