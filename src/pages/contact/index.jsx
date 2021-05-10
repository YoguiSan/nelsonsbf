import React, { useState } from 'react';
import {
  Button,
  Card,
  Container,
  Modal,
} from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';

import Layout from '../../components/Layout';
import ContactContainer from './Container';

import LogoTelegram from '../../assets/img/Telegram_logo.svg';
import LogoEmail from '../../assets/img/email.svg';

import { Creators as ContactCreators } from '../../stores/ducks/contact';

import AllPropTypes from '../../utils/propTypes';

const Contact = () => {
  const { register, errors, handleSubmit } = useForm();
  const [
    showTelegramForm,
    setShowTelegramForm,
  ] = useState(false);

  const [
    showEmailForm,
    setShowEmailForm,
  ] = useState(false);

  const { send, setParameter, clearAllParameters } = ContactCreators;

  const dispatch = useDispatch();

  const toggle = (form) => {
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
  };

  const onSubmitEmail = () => dispatch(send({ target: 'email' }));
  const onSubmitTelegram = () => dispatch(send({ target: 'telegram' }));

  return (
    <Layout>
      <ContactContainer id="contact">
        <Container className="d-flex flex-wrap justify-content-around">
          <Card
            className="col-sm-12 col-md-4"
            onClick={() => toggle('Telegram')}
          >
            <Card.Img src={LogoTelegram} />
            <Card.Title>
              Enviar mensagem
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
            <form action="#" onSubmit={handleSubmit(onSubmitEmail)}>
              <label
                id="label-email"
                htmlFor="email"
              >
                <span>
                  Seu e-mail
                </span>
                <input
                  ref={register({
                    required: true,
                    minLength: 5,
                    maxLength: 256,
                  })}
                  className={errors?.email && 'error'}
                  type="email"
                  name="email"
                  id="email"
                  onChange={event => dispatch(setParameter({
                    parameter: 'email',
                    value: event.target.value,
                  }))}
                />
                {errors?.email && <p className="error-message">Este campo é obrigatório</p>}
              </label>

              <label
                id="label-email-message"
                htmlFor="email-message"
              >
                <span>Sua mensagem</span>
                <textarea
                  ref={register({
                    required: true,
                    minLength: 3,
                    maxLength: 256,
                  })}
                  className={errors?.emailMessage && 'error'}
                  name="emailMessage"
                  id="email-message"
                  onChange={event => dispatch(setParameter({
                    parameter: 'message',
                    value: event.target.value,
                  }))}
                />
                {errors?.emailMessage && <p className="error-message">Este campo é obrigatório</p>}
              </label>

              <div className="d-flex justify-content-around">
                <Button variant="primary" type="submit">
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
            <form action="#" onSubmit={handleSubmit(onSubmitTelegram)}>
              <label
                id="label-phone"
                htmlFor="phone"
              >
                <span>Seu número</span>
                <input
                  ref={register({
                    required: true,
                    minLength: 11,
                    maxLength: 11,
                  })}
                  className={errors?.phone && 'error'}
                  type="number"
                  name="phone"
                  id="phone"
                  onChange={event => dispatch(setParameter({ parameter: 'phone', value: event.target.value }))}
                />
                {errors?.phone && <p className="error-message">Este campo é obrigatório</p>}
              </label>

              <label
                id="label-telegram-message"
                htmlFor="telegram-message"
              >
                <span>Sua mensagem</span>
                <textarea
                  ref={register({
                    required: true,
                    minLength: 3,
                    maxLength: 256,
                  })}
                  className={errors?.telegramMessage && 'error'}
                  name="telegramMessage"
                  id="telegram-message"
                  onChange={event => dispatch(setParameter({ parameter: 'message', value: event.target.value }))}
                />
                {errors?.telegramMessage && <p className="error-message">Este campo é obrigatório</p>}
              </label>

              <div className="d-flex justify-content-around">
                <Button variant="primary" type="submit">
                  Enviar
                </Button>
                <Button variant="danger" onClick={() => toggle('Telegram')}>
                  Cancelar
                </Button>
              </div>
            </form>
          </Modal.Body>
        </Modal>
      </ContactContainer>
    </Layout>
  );
};

Contact.propTypes = AllPropTypes;

export default Contact;
