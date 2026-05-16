import db from '../db/database.js';

// Helper to fetch FAQs by category
const getFaqsByCategory = (categories) => {
  const placeholders = categories.map(() => '?').join(',');
  return db.prepare(`
    SELECT question, answer, category FROM faqs
    WHERE category IN (${placeholders})
    ORDER BY category, question
  `).all(...categories);
};

// Helper to format FAQs as text
const formatFaqs = (faqs, title = 'Related Information') => {
  if (!faqs.length) return '';
  let text = `${title}:\n`;
  faqs.forEach(f => { text += `\nQ: ${f.question}\nA: ${f.answer}\n`; });
  return text + '\n';
};

export const buildContext = (userMessage) => {
  try {
    const msg = userMessage.toLowerCase();
    let context = '';

    const is = {
      // Courses / curriculum
      course:        msg.includes('course') || msg.includes('class') || msg.includes('subject') || msg.includes('curriculum') || msg.includes('syllabus'),
      credit:        msg.includes('credit') && !msg.includes('cost') && !msg.includes('price') && !msg.includes('how much') && !msg.includes('fee'),

      // Programs / degrees
      program:       msg.includes('program') || msg.includes('degree') || msg.includes('bachelor') || msg.includes('master') || msg.includes('phd') || msg.includes('doctorate') || msg.includes('major') || msg.includes('specialization'),

      // Prerequisites
      prereq:        msg.includes('prerequisite') || msg.includes('prereq') || msg.includes('before taking') || msg.includes('required before') || msg.includes('requirement for'),

      // Faculties / schools
      faculty:       msg.includes('faculty') || msg.includes('school of') || msg.includes('college') || msg.includes('institute') || msg.includes('department'),

      // Departments
      department:    msg.includes('department'),

      // Events
      event:         msg.includes('event') || msg.includes('activity') || msg.includes('happening') || msg.includes('schedule') || msg.includes('upcoming') || msg.includes('calendar') || msg.includes('conference') || msg.includes('hackathon') || msg.includes('fair') || msg.includes('ceremony') || msg.includes('festival') || msg.includes('symposium') || msg.includes('exam date') || msg.includes('deadline'),

      // Contacts / offices
      contact:       msg.includes('contact') || msg.includes('phone') || msg.includes('email') || msg.includes('office') || msg.includes('reach') || msg.includes('call') || msg.includes('number') || msg.includes('whatsapp') || msg.includes('address'),

      // Fees / costs
      fees:          msg.includes('cost') || msg.includes('fee') || msg.includes('price') || msg.includes('tuition') || msg.includes('how much') || msg.includes('per credit') || msg.includes('payment') || msg.includes('installment') || msg.includes('nssf') || msg.includes('registration fee') || msg.includes('operational fee') || msg.includes('usd') || msg.includes('dollar') || msg.includes('pay'),

      // Scholarships / financial aid
      scholarship:   msg.includes('scholarship') || msg.includes('financial aid') || msg.includes('discount') || msg.includes('merit') || msg.includes('excellence') || msg.includes('reduction') || msg.includes('grant') || msg.includes('funding') || msg.includes('bursary') || msg.includes('sat score') || msg.includes('ib points'),

      // Admission
      admission:     msg.includes('admission') || msg.includes('apply') || msg.includes('application') || msg.includes('enroll') || msg.includes('register') || msg.includes('freshman') || msg.includes('sophomore') || msg.includes('transfer') || msg.includes('requirement') || msg.includes('document') || msg.includes('baccalaureate') || msg.includes('entrance exam') || msg.includes('sat') || msg.includes('toefl') || msg.includes('ielts') || msg.includes('delf') || msg.includes('duolingo'),

      // Student services
      services:      msg.includes('service') || msg.includes('support') || msg.includes('counseling') || msg.includes('career') || msg.includes('library') || msg.includes('registrar') || msg.includes('student affairs') || msg.includes('cao') || msg.includes('it support') || msg.includes('helpdesk') || msg.includes('chaplain') || msg.includes('myusek') || msg.includes('portal') || msg.includes('webmail'),

      // Housing
      housing:       msg.includes('housing') || msg.includes('dorm') || msg.includes('accommodation') || msg.includes('residence') || msg.includes('live') || msg.includes('apartment'),

      // Location / campus
      location:      msg.includes('location') || msg.includes('where is') || msg.includes('address') || msg.includes('campus') || msg.includes('kaslik') || msg.includes('jounieh') || msg.includes('beirut') || msg.includes('map') || msg.includes('directions') || msg.includes('ruc') || msg.includes('regional') || msg.includes('chekka') || msg.includes('rmeich') || msg.includes('zahle'),

      // Rankings / about
      ranking:       msg.includes('ranking') || msg.includes('rank') || msg.includes('rated') || msg.includes('qs') || msg.includes('scimago') || msg.includes('accreditation') || msg.includes('accredited') || msg.includes('recognition') || msg.includes('history') || msg.includes('founded') || msg.includes('about usek') || msg.includes('president') || msg.includes('rector'),

      // Clubs / student life
      clubs:         msg.includes('club') || msg.includes('activity') || msg.includes('sport') || msg.includes('umc') || msg.includes('ieee') || msg.includes('asce') || msg.includes('asme') || msg.includes('student life') || msg.includes('extracurricular'),

      // Graduation / transcripts
      graduation:    msg.includes('graduation') || msg.includes('graduate') || msg.includes('transcript') || msg.includes('certificate') || msg.includes('diploma') || msg.includes('degree completion'),

      // Online / hybrid
      online:        msg.includes('online') || msg.includes('hybrid') || msg.includes('remote') || msg.includes('distance') || msg.includes('uclc') || msg.includes('continuing'),

      // Language of instruction
      language:      msg.includes('language') || msg.includes('english') || msg.includes('french') || msg.includes('arabic') || msg.includes('taught in') || msg.includes('instruction'),
    };

    if (is.prereq || (is.course && (msg.includes('need') || msg.includes('require') || msg.includes('before')))) {
      const coursesWithPrereqs = db.prepare(`
        SELECT DISTINCT c.id, c.code, c.name, p.name as program_name
        FROM courses c
        JOIN prerequisites pr ON pr.course_id = c.id
        LEFT JOIN programs p ON c.program_id = p.id
        ORDER BY c.code
      `).all();

      if (coursesWithPrereqs.length > 0) {
        context += 'Course Prerequisites:\n';
        coursesWithPrereqs.forEach(course => {
          const prereqs = db.prepare(`
            SELECT c2.code, c2.name FROM prerequisites p
            JOIN courses c2 ON p.prerequisite_course_id = c2.id
            WHERE p.course_id = ? ORDER BY c2.code
          `).all(course.id);
          context += `\n- ${course.code}: ${course.name} (${course.program_name || 'CS Program'})\n`;
          prereqs.forEach(p => { context += `  → Requires: ${p.code} (${p.name})\n`; });
        });
        context += '\n';
      }
    }

    if (is.course || is.credit) {
      const courses = db.prepare(`
        SELECT c.code, c.name, c.credits, c.semester, c.year_level, c.is_mandatory, c.description, p.name as program_name
        FROM courses c LEFT JOIN programs p ON c.program_id = p.id
        ORDER BY c.year_level, c.code
      `).all();

      if (courses.length > 0) {
        context += 'Available Courses:\n';
        let currentYear = null;
        courses.forEach(c => {
          if (c.year_level !== currentYear) {
            context += `\nYear ${c.year_level}:\n`;
            currentYear = c.year_level;
          }
          context += `- ${c.code}: ${c.name} (${c.credits} credits, ${c.semester || 'Both'} semester, ${c.is_mandatory ? 'Mandatory' : 'Elective'})\n`;
          if (c.description) context += `  ${c.description}\n`;
        });
        context += '\n';
      }
    }

    if (is.program || is.language) {
      const programs = db.prepare(`
        SELECT p.name, p.degree_type, p.duration_years, p.credits_required, p.language, p.description,
               d.name as dept_name, f.name as faculty_name
        FROM programs p
        LEFT JOIN departments d ON p.department_id = d.id
        LEFT JOIN faculties f ON d.faculty_id = f.id
        ORDER BY f.name, d.name, p.degree_type, p.name
      `).all();

      if (programs.length > 0) {
        context += 'Programs Offered at USEK:\n';
        let currentFaculty = '';
        programs.forEach(p => {
          if (p.faculty_name !== currentFaculty) {
            context += `\n${p.faculty_name}:\n`;
            currentFaculty = p.faculty_name;
          }
          context += `  - ${p.name} (${p.degree_type}, ${p.duration_years} years, ${p.credits_required} credits, Language: ${p.language})\n`;
          if (p.description) context += `    ${p.description}\n`;
        });
        context += '\n';
      }
    }

    if (is.faculty || is.department) {
      const faculties = db.prepare(`
        SELECT id, name, description, email, phone FROM faculties ORDER BY name
      `).all();

      if (faculties.length > 0) {
        context += 'USEK Schools and Faculties:\n';
        faculties.forEach(f => {
          context += `\n${f.name}\n`;
          if (f.description) context += `  ${f.description}\n`;
          if (f.email) context += `  Email: ${f.email}\n`;
          if (f.phone) context += `  Phone: ${f.phone}\n`;
        });
        context += '\n';
      }

      if (is.department) {
        const depts = db.prepare(`
          SELECT d.name, d.description, f.name as faculty_name
          FROM departments d LEFT JOIN faculties f ON d.faculty_id = f.id
          ORDER BY f.name, d.name
        `).all();

        if (depts.length > 0) {
          context += 'USEK Departments:\n';
          let currentFaculty = '';
          depts.forEach(d => {
            if (d.faculty_name !== currentFaculty) {
              context += `\n${d.faculty_name}:\n`;
              currentFaculty = d.faculty_name;
            }
            context += `  - ${d.name}\n`;
            if (d.description) context += `    ${d.description}\n`;
          });
          context += '\n';
        }
      }
    }

    if (is.event) {
      const events = db.prepare(`
        SELECT title, description, event_date, event_time, location, category
        FROM events ORDER BY event_date ASC
      `).all();

      if (events.length > 0) {
        context += 'USEK Events and Deadlines:\n';
        events.forEach(e => {
          context += `\n- ${e.title} [${e.category}]\n`;
          context += `  Date: ${e.event_date}${e.event_time ? ' at ' + e.event_time : ''}\n`;
          if (e.location) context += `  Location: ${e.location}\n`;
          if (e.description) context += `  ${e.description}\n`;
        });
        context += '\n';
      }

      // Add admission FAQs for deadline questions
      context += formatFaqs(getFaqsByCategory(['Admissions']).filter(f =>
        f.question.toLowerCase().includes('date') ||
        f.question.toLowerCase().includes('deadline') ||
        f.question.toLowerCase().includes('when')
      ), 'Admission Dates and Deadlines');
    }

    if (is.fees) {
      context += formatFaqs(getFaqsByCategory(['Fees']), 'Tuition Fees and Payment Information');

      // Include faculty descriptions which contain credit costs
      const faculties = db.prepare(`SELECT name, description FROM faculties ORDER BY name`).all();
      context += 'Credit Costs by School/Faculty:\n';
      faculties.forEach(f => {
        if (f.description?.toLowerCase().includes('credit')) {
          context += `\n- ${f.name}:\n  ${f.description}\n`;
        }
      });
      context += '\n';
    }

    if (is.scholarship) {
      context += formatFaqs(getFaqsByCategory(['Scholarships', 'Financial Aid']), 'Scholarships and Financial Aid');
    }

    if (is.admission) {
      context += formatFaqs(getFaqsByCategory(['Admissions']), 'Admission Information');
    }

    if (is.contact || is.services) {
      const contacts = db.prepare(`
        SELECT department_name, email, phone, office_location, office_hours, category
        FROM contacts ORDER BY category, department_name
      `).all();

      if (contacts.length > 0) {
        context += 'USEK Contacts and Offices:\n';
        let currentCat = '';
        contacts.forEach(c => {
          if (c.category !== currentCat) {
            context += `\n${c.category}:\n`;
            currentCat = c.category;
          }
          context += `  ${c.department_name}\n`;
          if (c.email) context += `    Email: ${c.email}\n`;
          if (c.phone) context += `    Phone: ${c.phone}\n`;
          if (c.office_location) context += `    Office: ${c.office_location}\n`;
          if (c.office_hours) context += `    Hours: ${c.office_hours}\n`;
        });
        context += '\n';
      }

      context += formatFaqs(getFaqsByCategory(['Student Services']), 'Student Services Information');
    }

    if (is.housing) {
      context += formatFaqs(
        getFaqsByCategory(['Student Services']).filter(f => f.question.toLowerCase().includes('hous')),
        'Housing Information'
      );
      // Add student affairs contact
      const sao = db.prepare(`SELECT * FROM contacts WHERE department_name LIKE '%Student Affairs%'`).get();
      if (sao) {
        context += `Student Affairs Office (for housing assistance):\n  Email: ${sao.email}\n  Phone: ${sao.phone}\n\n`;
      }
    }

    if (is.location) {
      context += formatFaqs(
        getFaqsByCategory(['General']).filter(f =>
          f.question.toLowerCase().includes('locat') ||
          f.question.toLowerCase().includes('where') ||
          f.question.toLowerCase().includes('campus') ||
          f.question.toLowerCase().includes('region')
        ),
        'Location and Campus Information'
      );
    }

    if (is.ranking) {
      context += formatFaqs(
        getFaqsByCategory(['General']).filter(f =>
          f.question.toLowerCase().includes('rank') ||
          f.question.toLowerCase().includes('history') ||
          f.question.toLowerCase().includes('president') ||
          f.question.toLowerCase().includes('about') ||
          f.question.toLowerCase().includes('accred')
        ),
        'About USEK'
      );
    }

    if (is.clubs) {
      context += formatFaqs(
        getFaqsByCategory(['Student Life', 'Student Services']).filter(f =>
          f.question.toLowerCase().includes('club') ||
          f.question.toLowerCase().includes('sport') ||
          f.question.toLowerCase().includes('activit')
        ),
        'Student Life and Clubs'
      );
    }

    if (is.graduation) {
      context += formatFaqs(
        getFaqsByCategory(['Academic']).filter(f =>
          f.question.toLowerCase().includes('transcript') ||
          f.question.toLowerCase().includes('graduat') ||
          f.question.toLowerCase().includes('certificate') ||
          f.question.toLowerCase().includes('diploma')
        ),
        'Graduation and Transcripts'
      );

      const registrar = db.prepare(`SELECT * FROM contacts WHERE department_name LIKE '%Registrar%'`).get();
      if (registrar) {
        context += `Registrar Office:\n  Email: ${registrar.email}\n  Hours: ${registrar.office_hours}\n\n`;
      }
    }

    if (is.online) {
      context += formatFaqs(
        getFaqsByCategory(['Academic']).filter(f =>
          f.question.toLowerCase().includes('online') ||
          f.question.toLowerCase().includes('hybrid') ||
          f.question.toLowerCase().includes('uclc') ||
          f.question.toLowerCase().includes('continuing')
        ),
        'Online and Hybrid Learning'
      );
    }

    if (msg.includes('myusek') || msg.includes('portal') || msg.includes('login') || msg.includes('log in')) {
      context += formatFaqs(
        getFaqsByCategory(['Student Services']).filter(f => f.question.toLowerCase().includes('myusek') || f.question.toLowerCase().includes('portal')),
        'MyUSEK Portal'
      );
    }

    if (context.trim() === '') {
      const allFaqs = db.prepare(`SELECT question, answer, category FROM faqs ORDER BY category, question`).all();
      context += 'General USEK Information (FAQs):\n';
      allFaqs.forEach(f => { context += `\nQ: ${f.question}\nA: ${f.answer}\n`; });

      context += '\nKey Contacts:\n';
      const keyContacts = db.prepare(`
        SELECT department_name, email, phone FROM contacts
        WHERE department_name IN ('Admissions Office', 'Registrar Office', 'Student Affairs Office (SAO)', 'University Main')
      `).all();
      keyContacts.forEach(c => {
        context += `\n- ${c.department_name}: ${c.email || ''} | ${c.phone || ''}\n`;
      });
    }

    return context.trim();
  } catch (error) {
    console.error('Context builder error:', error.message);
    return 'General university information is available. Please contact the USEK Admissions Office at admissions@usek.edu.lb or call +961 9 600 050 for details.';
  }
};