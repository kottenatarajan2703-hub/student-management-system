
package com.student_management;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student saveStudent(Student student) {
        return studentRepository.save(student);
    }

    public Student updateStudent(Integer id, Student updatedStudent) {

    Student existingStudent = studentRepository.findById(id).orElse(null);

    if (existingStudent == null) {
        return null;
    }

    existingStudent.setFirstName(updatedStudent.getFirstName());
    existingStudent.setLastName(updatedStudent.getLastName());
    existingStudent.setEmail(updatedStudent.getEmail());
    existingStudent.setPhone(updatedStudent.getPhone());
    existingStudent.setDateOfBirth(updatedStudent.getDateOfBirth());
    existingStudent.setGender(updatedStudent.getGender());
    existingStudent.setAddress(updatedStudent.getAddress());

    return studentRepository.save(existingStudent);
}

    public Student getStudentById(Integer id) {
        return studentRepository.findById(id).orElse(null);
    }

    public void deleteStudent(Integer id) {
        studentRepository.deleteById(id);
    }
}
