import { User } from './User';
import { prisma } from '../lib/prisma';

export class Parent extends User {
  constructor(
    id: string,
    email: string,
    name: string,
    age: number,
    address: string,
    phone: string
  ) {
    super(id, email, "PARENT", name, age, address, phone);
  }

  async viewChildProgress(studentId: string) {
    return await prisma.result.findMany({
      where: { studentId },
      include: { exam: { include: { course: true } } }
    });
  }

  async payFees(feeId: string) {
    // Demostrates fee collection process
    return await prisma.fee.update({
      where: { id: feeId, parentId: this.id },
      data: { status: "PAID", paidAt: new Date() }
    });
  }

  async getNotifications() {
    return ["Fee due next week", "Parent-Teacher meeting on Friday"];
  }
}
