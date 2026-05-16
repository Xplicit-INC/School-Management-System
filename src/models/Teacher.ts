import { User } from './User';
import { prisma } from '../lib/prisma';

export class Teacher extends User {
  constructor(
    id: string,
    email: string,
    name: string,
    age: number,
    address: string,
    phone: string
  ) {
    super(id, email, "TEACHER", name, age, address, phone);
  }

  async addMarks(studentId: string, examId: string, marks: number) {
    return await prisma.result.create({
      data: {
        studentId,
        examId,
        marks
      }
    });
  }

  async takeAttendance(studentId: string, date: Date, present: boolean) {
    return await prisma.attendance.create({
      data: {
        studentId,
        date,
        present
      }
    });
  }

  async getMyCourses() {
    return await prisma.course.findMany({
      where: { teacherId: this.id }
    });
  }
}
