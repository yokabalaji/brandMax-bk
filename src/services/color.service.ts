import {  Colour } from "../models";
import DataService from "../utils/data.service";

class ColourService extends DataService<Colour> {
  constructor() {
    super(Colour, []);
  }

}

export default ColourService;