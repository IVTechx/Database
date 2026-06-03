const Student = require('../models/mongo/Student');

const sampleStudents = [
  { name: 'Maya Johnson', age: 20, grade: 'A', email: 'maya.johnson@example.com' },
  { name: 'Aram Petrosyan', age: 22, grade: 'B+', email: 'aram.petrosyan@example.com' },
  { name: 'Sofia Martinez', age: 19, grade: 'A-', email: 'sofia.martinez@example.com' },
];

const createStudent = async (data) => new Student(data).save();
const createSampleStudents = () => Student.insertMany(sampleStudents, { ordered: false });
const getStudents = async (page = 1, limit = 10) => {
  const skip = (page - 1) * limit;
  const [data, total] = await Promise.all([
    Student.find().skip(skip).limit(limit).lean(),
    Student.countDocuments(),
  ]);
  return { data, total, page, limit };
};
const getStudentById = (id) => Student.findById(id);
const updateStudent = (id, updates) => Student.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
const deleteStudent = (id) => Student.findByIdAndDelete(id);

module.exports = { createSampleStudents, createStudent, getStudents, getStudentById, updateStudent, deleteStudent };
