import { action } from '../index';

export function setParameter(index, value) {
  action('SET_PARAMETER_REQUEST', {
    index,
    value,
  });
}

export function sendMail(email, message) {
  console.log(`sendMail(${email},${message})`)
}

export function sendTelegram(phone, message) {
  console.log(`sendTelegram(${phone},${message})`)
}
