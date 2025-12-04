import {  Tax } from "../models";
import DataService from "../utils/data.service";

class TaxService extends DataService<Tax> {
  constructor() {
    super(Tax, []);
  }

}

export default TaxService;