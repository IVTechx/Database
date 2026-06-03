const mongoService = require("../services/mongoService");

exports.create = async (req, res, next) => {
  try {
    const { name, age, grade, email } = req.body;
    if (!name || !age || !grade || !email) {
      return res.status(400).json({ error: "All fields (name, age, grade, email) are required" });
    }
    const student = await mongoService.createStudent({ name, age, grade, email });
    res.status(201).json(student);
  } catch (err) {
    // Handle duplicate email error (MongoDB code 11000)
    if (err.code === 11000) {
      return res.status(400).json({ error: "Email already exists" });
    }
    next(err);
  }
};

exports.seed = async (req, res, next) => {
  try {
    const students = await mongoService.createSampleStudents();
    res.status(201).json({ message: "Sample MongoDB students created", data: students });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: "One or more sample student emails already exist" });
    }
    next(err);
  }
};

exports.list = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const result = await mongoService.getStudents(page, limit);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.getOne = async (req, res, next) => {
  try {
    const student = await mongoService.getStudentById(req.params.id);
    if (!student) return res.status(404).json({ error: "Student not found" });
    res.json(student);
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { name, age, grade, email } = req.body;
    const updates = {};
    if (name !== undefined) updates.name = name;
    if (age !== undefined) updates.age = age;
    if (grade !== undefined) updates.grade = grade;
    if (email !== undefined) updates.email = email;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: "No fields to update" });
    }

    const student = await mongoService.updateStudent(req.params.id, updates);
    if (!student) return res.status(404).json({ error: "Student not found" });
    res.json(student);
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ error: "Email already exists" });
    next(err);
  }
};

exports.delete = async (req, res, next) => {
  try {
    const deleted = await mongoService.deleteStudent(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Student not found" });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
