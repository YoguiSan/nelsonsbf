import { action } from '../index';

export function setParameter(index, value) {
  action('SET_PARAMETER_REQUEST', {
    index,
    value,
  });
}

export function sendMail(email, message) {
  if (email && message) {
    action('SEND_EMAIL_REQUEST', {
      email,
      message,
    });
  }
}

export function sendTelegram(phone, message) {
  if (phone && message) {
    action('SEND_TELEGRAM_REQUEST', {
      phone,
      message,
    });
  }
}
