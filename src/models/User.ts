import { Person } from './Person';

export class User extends Person {
  constructor(
    public id: string,
    public email: string,
    public role: string,
    name: string,
    age: number,
    address: string,
    phone: string
  ) {
    super(name, age, address, phone);
  }

  getCredentials() {
    return { id: this.id, email: this.email, role: this.role };
  }
}
