import React from 'react';
import {
  Button,
  Card,
  Container,
  Modal,
} from 'react-bootstrap';
import { connect } from 'react-redux';

import LogoTelegram from '../../assets/img/Telegram_logo.svg';
import LogoEmail from '../../assets/img/email.svg';

import {
  setParameter, sendMail, sendTelegram
} from '../../stores/actions/contact-actions';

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

  send(index) {
    const {
      [index]: target,
      message,
    } = this.props.contact;

    if (!target || !message) {
      console.log('Favor informar todos os dados solicitados');
      return;
    } else {
      if (index === 'email') sendMail(target, message);
      else if (index === 'telegram') sendTelegram(target, message);
    }
  }

  render() {
    const {
      showEmailForm,
      showTelegramForm,
    } = this.state;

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

        <Modal
          id="modal-email"
          show={showEmailForm}
        >
          <Modal.Header>
            <Modal.Title>

            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <form action="#">
              <label
                id="label-email"
                htmlFor="email">
                <span>Seu e-mail</span>
                <input
                  type="email"
                  id="email"
                  onChange={(event) => setParameter('email', event.target.value)}
                />
              </label>

              <label
                id="label-message"
                htmlFor="message">
                <span>Sua mensagem</span>
                <textarea
                  id="message"
                  onChange={(event) => setParameter('message', event.target.value)}
                />
              </label>

              <div className="d-flex justify-content-around">
                <Button variant="primary" onClick={() => this.send('email')}>
                  Enviar
                </Button>
                <Button variant="danger" onClick={() => this.toggle('Email')}>
                  Cancelar
                </Button>
              </div>
            </form>
          </Modal.Body>
        </Modal>

      </main>
    );
  }
}

const mapStateToProps = state => ({
  contact: state.contactState,
});

export default connect(mapStateToProps)(Contact);
