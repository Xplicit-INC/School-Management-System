import { User } from './User';
import { prisma } from '../lib/prisma';

export class Student extends User {
  constructor(
    id: string,
    email: string,
    name: string,
    age: number,
    address: string,
    phone: string,
    public grade: string,
    public section: string
  ) {
    super(id, email, "STUDENT", name, age, address, phone);
  }

  async checkMarks() {
    return await prisma.result.findMany({
      where: { studentId: this.id },
      include: { exam: { include: { course: true } } }
    });
  }

  async getTimetable() {
    // Assuming simple mapping for Demo
    return await prisma.course.findMany();
  }

  async checkAttendance() {
    return await prisma.attendance.findMany({
      where: { studentId: this.id }
    });
  }
}
