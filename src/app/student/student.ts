import { Component , signal ,computed } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-student',
  styleUrl: './student.css',
  templateUrl: './student.html',
})
export class Student {
  students = signal([
    { id: 1, name: 'Ahmed', age: 22 },
    { id: 2, name: 'Sarra', age: 17 }
  ]);

  majorStudents = computed(() =>
    this.students().filter(student => student.age >= 18)
  );

  addStudent() {
    this.students.update(current => [
      ...current,
      { id: Date.now(), name: 'Ali', age: 21 }
    ]);
  }
}
