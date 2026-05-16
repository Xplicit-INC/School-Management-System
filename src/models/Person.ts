export abstract class Person {
  constructor(
    public name: string,
    public age: number,
    public address: string,
    public phone: string
  ) {}

  getContactInfo(): string {
    return `${this.name} - ${this.phone} (${this.address})`;
  }
}
