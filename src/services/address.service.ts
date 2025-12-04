import { Address } from "../models";
import DataService from "../utils/data.service";

class AddressService extends DataService<Address> {
  constructor() {
    super(Address, []);
  }
}

export default AddressService;
