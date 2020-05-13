import Api from '../utils/Api';

export default class ContactService {
  constructor() {
    this.api = Api;
    this.send = async (target, data) => {
      let request;
      for (let i = 0; i < this.api.length; i += 1) {
        try {
          request = await (this.api[i].post(`/${target}`, data));
          if (
            request.status === 200
            || request.status === 201
            || request.status === 204
          ) {
            break;
          }
        } catch (e) {
          console.log(e);
        }
      }
      return request;
    };
  }
}
