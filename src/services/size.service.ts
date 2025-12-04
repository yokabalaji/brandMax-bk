import {  Size } from "../models";
import DataService from "../utils/data.service";

class SizeService extends DataService<Size> {
  constructor() {
    super(Size, []);
  }

}

export default SizeService;