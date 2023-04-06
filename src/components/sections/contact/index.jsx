import React, { useState } from 'react';
import {
  Card,
  Grid,
  Row,
  Column,
  Modal,
  Form,
  Title,
} from 'pure-ui-react';
import { useDispatch } from 'react-redux';

import ContactContainer from './Container';

import LogoTelegram from '../../../assets/img/Telegram_logo.svg';
import LogoEmail from '../../../assets/img/email.svg';

import { Creators as ContactCreators } from '../../../stores/ducks/contact';

import { SectionPropTypes } from '../assets/json';
import AllPropTypes from '../../../utils/propTypes';

const Contact = ({
  id,
  focused,
  background,
}) => {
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

  const onSubmitEmail = () => {
    dispatch(send({ target: 'email' }));
  };
  const onSubmitTelegram = () => {
    dispatch(send({ target: 'telegram' }));
  };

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
    onChange: (event) => dispatch(setParameter({
      parameter: 'email',
      value: event?.target?.value,
    })),
  }, {
    ...inputsInfo,
    name: 'message',
    type: 'textarea',
    label: 'Sua mensagem',
    errorMessage: 'Favor inserir sua mensagem',
    rows: 50,
    onChange: (event) => dispatch(setParameter({
      parameter: 'message',
      value: event?.target?.value,
    })),
  }];

  const inputsTelegram = [{
    ...inputsInfo,
    name: 'telegram',
    type: 'tel',
    label: 'Seu telefone',
    errorMessage: 'Favor inserir um telefone válido',
    onChange: (event) => dispatch(setParameter({
      parameter: 'phone',
      value: event?.target?.value,
    })),
  }, {
    ...inputsInfo,
    name: 'message',
    type: 'textarea',
    label: 'Sua mensagem',
    errorMessage: 'Favor inserir sua mensagem',
    rows: 50,
    onChange: (event) => dispatch(setParameter({
      parameter: 'message',
      value: event?.target?.value,
    })),
  }];

  const formParameters = {
    // direction: 'column',
    inputExtraSmall: 12,
    inputSmall: 12,
    inputMedium: 6,
    inputLarge: 6,
    inpuExtraLarge: 6,
    submitButtonText: 'Enviar',
    cancelButtonText: 'Cancelar',
  };

  return (
    <ContactContainer
      id={id}
      focused={focused}
      background={background}
    >
      <Grid>
        <Row>
          <Column
            extraSmall={12}
          >
            <Title
              type="h2"
              text="Contato"
            />
          </Column>
        </Row>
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
          {...formParameters}
          onSubmit={onSubmitEmail}
          onCancel={() => {
            dispatch(clearAllParameters({}));
            toggle('Email');
          }}
          inputs={inputsEmail}
        />
      </Modal>
      <Modal
        title="Telegram"
        open={showTelegramForm}
        setOpen={setShowTelegramForm}
      >
        <Form
          {...formParameters}
          onSubmit={onSubmitTelegram}
          onCancel={() => {
            dispatch(clearAllParameters({}));
            toggle('Telegram');
          }}
          inputs={inputsTelegram}
        />
      </Modal>
    </ContactContainer>
  );
};

Contact.propTypes = {
  ...SectionPropTypes,
  ...AllPropTypes,
};

export default Contact;
