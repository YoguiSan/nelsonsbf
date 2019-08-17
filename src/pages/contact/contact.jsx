import React from 'react';
import {
  Card,
  Container,
} from 'react-bootstrap';

import LogoTelegram from '../../assets/img/Telegram_logo.svg';
import LogoEmail from '../../assets/img/email.svg';

import './contact.scss';

class Contact extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showTelegramForm: false,
      showEmailForm: false,
    };
  }

  toggle(form) {
    const index = `show${form}Form`;
    this.setState({
      [index]: !this.state[index],
    });
  }

  render() {
    return (
      <main>
        <Container className="d-flex flex-wrap justify-content-around">
          <Card
            className="col-sm-12 col-md-4"
            onClick={() => this.toggle('Telegram')}
          >
            <Card.Img src={LogoTelegram} />
            <Card.Title>
              (11) 97752-7574
            </Card.Title>
          </Card>

          <Card
            className="col-sm-12 col-md-4"
            onClick={() => this.toggle('Email')}
          >
            <Card.Img src={LogoEmail} />
            <Card.Title>
              nelsonsbf@protonmail.com
            </Card.Title>
          </Card>
        </Container>
      </main>
    );
  }
}

export default Contact;
