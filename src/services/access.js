import Api from '../utils/Api';

export default class AccessService {
  constructor() {
    this.api = Api;
    this.save = async (data) => {
      let request;
      for (let i = 0; i < this.api.length; i += 1) {
        try {
          request = await this.api[i].post('/access', data);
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
    this.get = async () => {
      let request;
      for (let i = 0; i < this.api.length; i += 1) {
        request = await this.api[i].get('/access');
        if (
          request.status === 200
          || request.status === 201
          || request.status === 204
        ) {
          break;
        }
      }
      return request;
    };
  }
}
