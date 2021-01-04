import React, { useState } from 'react';
import {
  Button,
  Card,
  Container,
  Modal,
} from 'react-bootstrap';
import { useDispatch } from 'react-redux';

import LogoTelegram from '../../assets/img/Telegram_logo.svg';
import LogoEmail from '../../assets/img/email.svg';

// import { Creators as InterfaceCreators } from '../../stores/ducks/interface';
import { Creators as ContactCreators } from '../../stores/ducks/contact';

import AllPropTypes from '../../utils/propTypes';

import './index.scss';

const Contact = () => {
  const [
    showTelegramForm,
    setShowTelegramForm,
  ] = useState(false);

  const [
    showEmailForm,
    setShowEmailForm,
  ] = useState(false);

  const { send, setParameter, clearAllParameters } = ContactCreators;

  // const { contactState: contact } = useSelector(state => state);

  const dispatch = useDispatch();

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

  return (
    <main id="contact">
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
        onExit={() => dispatch(clearAllParameters())}
        onHide={() => dispatch(clearAllParameters())}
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
                onChange={event => dispatch(setParameter({
                  parameter: 'email',
                  value: event.target.value,
                }))}
              />
            </label>

            <label
              id="label-email-message"
              htmlFor="email-message">
              <span>Sua mensagem</span>
              <textarea
                id="email-message"
                onChange={event => dispatch(setParameter({
                  parameter: 'message',
                  value: event.target.value,
                }))}
              />
            </label>

            <div className="d-flex justify-content-around">
              <Button variant="primary" onClick={() => dispatch(send({ target: 'email' }))}>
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
        onExit={() => dispatch(clearAllParameters({}))}
        onHide={() => dispatch(clearAllParameters({}))}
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
                onChange={event => dispatch(setParameter({ parameter: 'phone', value: event.target.value }))}
              />
            </label>

            <label
              id="label-telegram-message"
              htmlFor="telegram-message">
              <span>Sua mensagem</span>
              <textarea
                id="telegram-message"
                onChange={event => dispatch(setParameter({ parameter: 'message', value: event.target.value }))}
              />
            </label>

            <div className="d-flex justify-content-around">
              <Button variant="primary" onClick={() => dispatch(send({ target: 'telegram' }))}>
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

Contact.propTypes = AllPropTypes;

export default Contact;
