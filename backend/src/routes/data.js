import express from 'express';
import {
  getFaculties,
  getDepartments,
  getPrograms,
  getCourses,
  getEvents,
  getContacts,
  getFaqs
} from '../controllers/dataController.js';

const router = express.Router();

router.get('/faculties', getFaculties);
router.get('/departments', getDepartments);
router.get('/programs', getPrograms);
router.get('/courses', getCourses);
router.get('/events', getEvents);
router.get('/contacts', getContacts);
router.get('/faqs', getFaqs);

export default router;
