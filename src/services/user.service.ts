import DataService from "../utils/data.service";
import User, { UserAttributes } from "../models/user.model";

class UserService extends DataService<User> {
  constructor() {
    super(User, []);
  }

  // async userCreate(data: Partial<UserAttributes>) {
  //   const newUser = await User.create({
  //     name: data.name!,
  //     phone: data.phone!,
  //     email: data.email!,
  //     address: data.address!,
  //     city: data.city!,
  //     pincode: data.pincode!,
  //     state: data.state!,
  //     code: data.code!,
  //     is_active: data.is_active ?? 1,
  //     dt: new Date(),
  //   });

  //   return newUser;
  // }
}

export default UserService;
