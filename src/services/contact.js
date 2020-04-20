import axios from 'axios';

import Api from '../utils/Api';
import Config from '../config';

export default class ContactService {
  constructor() {
    this.api = Api;
    this.send = async (target, data) => {
      let request;
      if (target !== 'telegram') {
        for (let i = 0; i < this.api.length; i += 1) {
          request = this.api[i].post(`/${target}`, data);
          if (
            request.status === 200
            || request.status === 201
            || request.status === 204
          ) {
            break;
          }
        }
        return request;
      }
      return this.sendTelegram(data);
    };
    this.sendTelegram = async ({ phone, message }) => {
      const text = `
        Enviado de: ${phone}

        ${message}
      `;
      const { telegramToken, telegramChatId } = Config;

      const request = axios.get(`https://api.telegram.org/bot${telegramToken}/sendMessage?chat_id=${telegramChatId}&text=${text}`);

      return request;
    };
  }
}
