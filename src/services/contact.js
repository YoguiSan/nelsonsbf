import Api from '../utils/Api';

export default class ContactService {
  constructor() {
    this.api = Api;
  }

  sendMail = async data => this.api.post('/', data);
  sendTelegram = async data => this.api.post('/', data);
}
