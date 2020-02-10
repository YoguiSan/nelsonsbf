import React, { useState, useEffect } from 'react';
import {
  Button,
  Card,
  Container,
  Modal,
} from 'react-bootstrap';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';

import LogoTelegram from '../../assets/img/Telegram_logo.svg';
import LogoEmail from '../../assets/img/email.svg';

/*
import {
  setParameter,
  sendMail,
  sendTelegram,
} from '../../stores/actions/contact-actions';
*/

import { Creators as interfaceActions } from '../../stores/reducers/interface-reducers';

import AllPropTypes from '../../utils/propTypes';

import './contact.scss';

const Contact = (props) => {
  const [
    showTelegramForm,
    setShowTelegramForm,
  ] = useState(false);

  const [
    showEmailForm,
    setShowEmailForm,
  ] = useState(false);

  const {
    setParameter,
    sendMail,
    sendTelegram,
  } = props;

  // useEffect(() => {
  function toggle(form) {
    let result;
    switch (form) {
      case 'Email':
        result = setShowEmailForm(!showEmailForm);
        break;
      case 'Telegram':
        result = setShowTelegramForm(!showTelegramForm);
        break;
      default:
        break;
    }
    return result;
  }
  // });

  const send = (index) => {
    const {
      contact: {
        [index]: target,
        message,
      },
    } = props;

    if (!target || !message) {
      console.log('Favor informar todos os dados solicitados');
    } else {
      switch (index) {
        case 'email':
          sendMail(target, message);
          break;
        case 'telegram':
          sendTelegram(target, message);
          break;
        default:
          break;
      }
    }
  };

  return (
    <main>
      <Container className="d-flex flex-wrap justify-content-around">
        <Card
          className="col-sm-12 col-md-4"
          onClick={() => toggle('Telegram')}
        >
          <Card.Img src={LogoTelegram} />
          <Card.Title>
            (11) 97752-7574
          </Card.Title>
        </Card>

        <Card
          className="col-sm-12 col-md-4"
          onClick={() => toggle('Email')}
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
            Enviar e-mail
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
                onChange={event => setParameter('email', event.target.value)}
              />
            </label>

            <label
              id="label-email-message"
              htmlFor="email-message">
              <span>Sua mensagem</span>
              <textarea
                id="email-message"
                onChange={event => setParameter('message', event.target.value)}
              />
            </label>

            <div className="d-flex justify-content-around">
              <Button variant="primary" onClick={() => send('email')}>
                Enviar
              </Button>
              <Button variant="danger" onClick={() => toggle('Email')}>
                Cancelar
              </Button>
            </div>
          </form>
        </Modal.Body>
      </Modal>

      <Modal
        id="modal-telegram"
        show={showTelegramForm}
      >
        <Modal.Header>
          <Modal.Title>
            Enviar mensagem via Telegram
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form action="#">
            <label
              id="label-phone"
              htmlFor="phone"
            >
              <span>Seu número</span>
              <input
                type="number"
                id="phone"
                onChange={event => setParameter('phone', event.target.value)}
              />
            </label>

            <label
              id="label-telegram-message"
              htmlFor="telegram-message">
              <span>Sua mensagem</span>
              <textarea
                id="telegram-message"
                onChange={event => setParameter('message', event.target.value)}
              />
            </label>

            <div className="d-flex justify-content-around">
              <Button variant="primary" onClick={() => send('telegram')}>
                Enviar
              </Button>
              <Button variant="danger" onClick={() => toggle('Telegram')}>
                Cancelar
              </Button>
            </div>
          </form>
        </Modal.Body>
      </Modal>

    </main>
  );
};

/*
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
      contact: {
        [index]: target,
        message,
      },
    } = this.props;

    if (!target || !message) {
      console.log('Favor informar todos os dados solicitados');
    } else {
      switch (index) {
        case 'email':
          sendMail(target, message);
          break;
        case 'telegram':
          sendTelegram(target, message);
          break;
        default:
          break;
      }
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
              Enviar e-mail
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
                  onChange={event => setParameter('email', event.target.value)}
                />
              </label>

              <label
                id="label-email-message"
                htmlFor="email-message">
                <span>Sua mensagem</span>
                <textarea
                  id="email-message"
                  onChange={event => setParameter('message', event.target.value)}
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

        <Modal
          id="modal-telegram"
          show={showTelegramForm}
        >
          <Modal.Header>
            <Modal.Title>
              Enviar mensagem via Telegram
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <form action="#">
              <label
                id="label-phone"
                htmlFor="phone">
                <span>Seu número</span>
                <input
                  type="number"
                  id="phone"
                  onChange={event => setParameter('phone', event.target.value)}
                />
              </label>

              <label
                id="label-telegram-message"
                htmlFor="telegram-message">
                <span>Sua mensagem</span>
                <textarea
                  id="telegram-message"
                  onChange={event => setParameter('message', event.target.value)}
                />
              </label>

              <div className="d-flex justify-content-around">
                <Button variant="primary" onClick={() => this.send('telegram')}>
                  Enviar
                </Button>
                <Button variant="danger" onClick={() => this.toggle('Telegram')}>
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

*/

Contact.propTypes = AllPropTypes;

const mapStateToProps = state => ({
  contact: state.contactState,
});

const mapDispatchToProps = dispatch => bindActionCreators({
  ...interfaceActions,
}, dispatch);

export default connect(mapStateToProps, mapDispatchToProps)(Contact);
