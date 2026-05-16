import db from '../db/database.js';

export const getFaculties = (req, res, next) => {
  try {
    const faculties = db.prepare(`
      SELECT id, name, description, dean, email, phone, website, created_at
      FROM faculties
      ORDER BY name
    `).all();

    res.json(faculties);
  } catch (error) {
    next(error);
  }
};

export const getDepartments = (req, res, next) => {
  try {
    const departments = db.prepare(`
      SELECT d.id, d.name, d.description, d.head, d.email, d.phone, 
             f.id as faculty_id, f.name as faculty_name, d.created_at
      FROM departments d
      LEFT JOIN faculties f ON d.faculty_id = f.id
      ORDER BY f.name, d.name
    `).all();

    res.json(departments);
  } catch (error) {
    next(error);
  }
};

export const getPrograms = (req, res, next) => {
  try {
    const programs = db.prepare(`
      SELECT p.id, p.name, p.degree_type, p.duration_years, p.credits_required, p.language,
             d.id as department_id, d.name as department_name,
             f.id as faculty_id, f.name as faculty_name, p.created_at
      FROM programs p
      LEFT JOIN departments d ON p.department_id = d.id
      LEFT JOIN faculties f ON d.faculty_id = f.id
      ORDER BY f.name, d.name, p.name
    `).all();

    res.json(programs);
  } catch (error) {
    next(error);
  }
};

export const getCourses = (req, res, next) => {
  try {
    const { program_id } = req.query;

    let query = `
      SELECT c.id, c.code, c.name, c.credits, c.semester, c.year_level, c.description, 
             c.is_mandatory, p.id as program_id, p.name as program_name, c.created_at
      FROM courses c
      LEFT JOIN programs p ON c.program_id = p.id
    `;

    if (program_id) {
      query += ` WHERE c.program_id = ?`;
      const courses = db.prepare(query + ` ORDER BY c.code`).all(program_id);
      return res.json(courses);
    }

    query += ` ORDER BY p.name, c.code`;
    const courses = db.prepare(query).all();
    res.json(courses);
  } catch (error) {
    next(error);
  }
};

export const getEvents = (req, res, next) => {
  try {
    const events = db.prepare(`
      SELECT e.id, e.title, e.description, e.event_date, e.event_time, e.location, e.category,
             f.id as faculty_id, f.name as faculty_name, e.created_at
      FROM events e
      LEFT JOIN faculties f ON e.faculty_id = f.id
      ORDER BY e.event_date ASC
    `).all();

    res.json(events);
  } catch (error) {
    next(error);
  }
};

export const getContacts = (req, res, next) => {
  try {
    const contacts = db.prepare(`
      SELECT id, department_name, contact_person, email, phone, office_location, office_hours, category, created_at
      FROM contacts
      ORDER BY category, department_name
    `).all();

    res.json(contacts);
  } catch (error) {
    next(error);
  }
};

export const getFaqs = (req, res, next) => {
  try {
    const faqs = db.prepare(`
      SELECT id, question, answer, category, created_at
      FROM faqs
      ORDER BY category, question
    `).all();

    res.json(faqs);
  } catch (error) {
    next(error);
  }
};
