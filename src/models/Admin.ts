import { User } from './User';
import { prisma } from '../lib/prisma';

export class Admin extends User {
  constructor(
    id: string,
    email: string,
    name: string,
    age: number,
    address: string,
    phone: string
  ) {
    super(id, email, "ADMIN", name, age, address, phone);
  }

  async manageStudent(studentData: any) {
    // Demo implementation
    return await prisma.user.create({ data: { ...studentData, role: "STUDENT" } });
  }

  async manageTeacher(teacherData: any) {
    return await prisma.user.create({ data: { ...teacherData, role: "TEACHER" } });
  }

  async collectFee(feeId: string) {
    return await prisma.fee.update({
      where: { id: feeId },
      data: { status: "PAID", paidAt: new Date() }
    });
  }
}
