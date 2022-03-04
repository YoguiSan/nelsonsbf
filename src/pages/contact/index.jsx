import React, { useState } from 'react';
import {
  Button,
  Card,
  Grid,
  Row,
  Column,
  Modal,
  Form,
} from 'pure-ui-react';
import { useDispatch } from 'react-redux';

import Layout from '../../components/Layout';
import ContactContainer from './Container';

import LogoTelegram from '../../assets/img/Telegram_logo.svg';
import LogoEmail from '../../assets/img/email.svg';

import { Creators as ContactCreators } from '../../stores/ducks/contact';

import AllPropTypes from '../../utils/propTypes';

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

  const inputsInfo = {
    variant: 'underlined',
    required: true,
  };

  const inputsEmail = [{
    ...inputsInfo,
    name: 'email',
    type: 'email',
    label: 'Seu e-mail',
    errorMessage: 'Favor inserir um e-mail válido',
  }, {
    ...inputsInfo,
    name: 'message',
    type: 'textarea',
    label: 'Sua mensagem',
    errorMessage: 'Favor inserir sua mensagem',
  }];

  const inputsTelegram = [{
    ...inputsInfo,
    name: 'telegram',
    type: 'tel',
    label: 'Seu telefone',
    errorMessage: 'Favor inserir um telefone válido',
  }, {
    ...inputsInfo,
    name: 'message',
    type: 'textarea',
    label: 'Sua mensagem',
    errorMessage: 'Favor inserir sua mensagem',
  }];

  return (
    <Layout>
      <ContactContainer id="contact">
        <Grid>
          <Row>
            <Column
              extraSmall={12}
              medium={4}
            >
              <Card
                image={LogoTelegram}
                imageAlt="Telegram"
                imageWidth={100}
                unit="%"
                title="Enviar mensagem"
                classes={['contact-card']}
                onClick={() => toggle('Telegram')}
              />
            </Column>
            <Column
              extraSmall={12}
              medium={4}
            >
              <Card
                image={LogoEmail}
                imageAlt="Email"
                imageWidth={100}
                unit="%"
                title="Enviar e-mail"
                classes={['contact-card']}
                onClick={() => toggle('Email')}
              />
            </Column>
          </Row>
        </Grid>

        <Modal
          title="Email"
          open={showEmailForm}
          setOpen={setShowEmailForm}
        >
          <Form
            onSubmit={onSubmitEmail}
            onCancel={() => dispatch(clearAllParameters({}))}
            direction="column"
            inputs={inputsEmail}
            inputExtraSmall={12}
            inputMedium={6}
            inputLarge={6}
            inpuExtraLarge={6}
          />
        </Modal>

        <Modal
          title="Telegram"
          open={showTelegramForm}
          setOpen={setShowTelegramForm}
        >
          <Form
            onSubmit={onSubmitTelegram}
            onCancel={() => dispatch(clearAllParameters({}))}
            inputs={inputsTelegram}
            inputExtraSmall={12}
          />
        </Modal>
      </ContactContainer>
    </Layout>
  );
};

Contact.propTypes = AllPropTypes;

export default Contact;
