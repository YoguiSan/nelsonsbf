import React from 'react';
import {
  Grid,
} from 'semantic-ui-react';

import ProfilePic from '../../assets/img/me.jpg';

const Main = (props) => {
  return (
    <main>
      <Grid>
        <Grid.Row>
          <Grid.Column
            computer={10}
            tablet={16}
            mobile={16}
          >
            <figure>
              <img alt="Nelson" src={ProfilePic} />
            </figure>
          </Grid.Column>
        </Grid.Row>
      </Grid>
    </main>
  );
}

export default Main;
