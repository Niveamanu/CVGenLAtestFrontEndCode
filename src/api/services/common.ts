import { toast } from "react-toastify";
import * as http from "./http";
import ApiService from "./service";

export class CommonService extends ApiService {
  async ping() {
    try {
      const url = `${this.apiDomain}/`;
      const response = await http.get(url, this.store);
      return response;
    } catch (error) {
      // TODO: Handle this
    }
  }
}
