import db from '../db/database.js';
import { initializeSchema } from '../db/schema.js';

try {
  initializeSchema();

  // ==================== FACULTIES ====================
  const facultyStmt = db.prepare(`
    INSERT OR IGNORE INTO faculties (name, description, email, phone)
    VALUES (?, ?, ?, ?)
  `);

  const faculties = [
    [
      'Business School',
      'Founded in 1966 as Faculty of Business and Commercial Sciences, renamed Business School in 2018. Offers BBA (with emphases in Audit, Finance-CFA Path, Business Computing, Management and Entrepreneurship, Marketing, Transport and Logistics), MBA (multiple tracks), and PhD in Business. Partner schools: Excelia Business School, HEC Montréal, Panthéon Assas Paris II. Credit cost: $350/credit for business courses.',
      'business@usek.edu.lb',
      '+961 9 600 000'
    ],
    [
      'School of Engineering',
      'Offers Bachelor (3 years) and Master (2 years) programs in 6 departments: Mechanical Engineering, Civil Engineering, Chemical and Petroleum Engineering, Biomedical Engineering, Electrical/Telecommunications/Computer Engineering, and Agricultural and Food Engineering. Credit cost: $406/credit for most programs, $233 for Agricultural Engineering, $305 for Food Engineering.',
      'soe@usek.edu.lb',
      '+961 9 600 960'
    ],
    [
      'School of Architecture and Design',
      'Established in 1974. Holds NAAB International Certification. Offers programs in Architecture (combined Bachelor+Master, 5 years), Interior Design, Communication and Visual Arts, and Digital Media. Credit cost: $340 for Architecture, $320 for Interior Design and Design programs.',
      'architecture@usek.edu.lb',
      '+961 9 600 000'
    ],
    [
      'School of Law and Political Sciences',
      'Inaugurated November 10, 1988. Offers Law Degree, Bachelor in International Relations, multiple Master programs (Criminology, Business Law, Private Law, Public Law, International and Comparative Law, International Contracts, Diplomacy, Middle Eastern Studies, Political Sciences), and PhD in Law. Partnerships with Indiana University-Purdue, University of Montpellier, University of Poitiers, Syracuse University. Credit cost: $233 for Law, $220 for Political Sciences.',
      'law@usek.edu.lb',
      '+961 9 600 000'
    ],
    [
      'School of Medicine and Medical Sciences',
      'Offers Doctor of Medicine (MD, 7 years), Bachelor in Fundamental Health Sciences (110-140 credits), and over 20 Diplomas of Specialized Studies (Cardiology, Neurology, Orthopedics, Pediatrics, Radiology, Surgery, etc.). Clinical training at Notre Dame de Secours (NDS) University Hospital in Jbeil. Medical building (François Bassil Medical Building) located in Hboub, 24.5 km north of Kaslik. Credit cost: $442 for Medicine.',
      'medicine@usek.edu.lb',
      '+961 9 600 000'
    ],
    [
      'School of Music and Performing Arts',
      'Founded in 1970 as Institute of Musicology, first music school in Middle East and North Africa. Affiliated to Faculty of Arts and Sciences. Offers Bachelor in Music (emphases: Musicology, Music Education, Sacred Music, Music Industry, Music Therapy, Ethnomusicology), Bachelor in Higher and Specialized Music Education, Bachelor in Performing Arts, Research Master in Music, Master in Performing Arts, and PhD in Music and Theater. Credit cost: $220/credit.',
      'music@usek.edu.lb',
      '+961 9 600 000'
    ],
    [
      'Pontifical School of Theology',
      'Operating under official mandate from Lebanese Assembly of Catholic Patriarchs and Bishops (1974), ratified by Rome (1982). Focuses on oriental theology and ecumenical spirit. Offers Bachelor, Master, and PhD in Theology. Credit cost: $220/credit.',
      'theology@usek.edu.lb',
      '+961 9 600 000'
    ],
    [
      'Higher Institute of Nursing Sciences',
      'Affiliated to School of Medicine and Medical Sciences. Established in 1981, became university institute in 1999 (Decree N°1948). Located in Jbeil (Byblos). Offers Bachelor of Science in Nursing Sciences (3 years). Mission: professional university-level nursing education for public health improvement. Credit cost: $220/credit.',
      'nursing@usek.edu.lb',
      '+961 9 600 000'
    ],
    [
      'Faculty of Arts and Sciences',
      'Founded in 2019 through merger of Faculty of Letters/Philosophy/Humanities, Sciences, and Music. Contains School of Computer Science. Departments: Communication Arts, Conservation/Sacred Art, Education, Journalism, Languages/Literatures, History, Liturgy, Performing Arts, Philosophy, Psychology/Social Sciences, Religious Sciences, Biology, Chemistry/Biochemistry, Computer Science and IT, Mathematics, Nutrition and Food Sciences. Credit cost varies: CS/Math/Sciences $350, Cinema $320, Nutrition $305, Humanities/Languages $220.',
      'fas@usek.edu.lb',
      '+961 9 600 000'
    ],
  ];

  faculties.forEach(f => facultyStmt.run(...f));
  console.log('✓ Inserted faculties');

  // ==================== DEPARTMENTS ====================
  const deptStmt = db.prepare(`
    INSERT OR IGNORE INTO departments (faculty_id, name, description)
    VALUES ((SELECT id FROM faculties WHERE name = ?), ?, ?)
  `);

  const departments = [
    // Business School
    ['Business School', 'Department of Business Administration', 'BBA emphases: Audit, Finance (CFA Path), Business Computing, Management and Entrepreneurship, Marketing, Transport and Logistics. Graduate: MBA (Audit, Finance, Marketing, Management and International Affairs, Human Resources, Financial Engineering). PhD in Business.'],
    ['Business School', 'Department of International Hospitality and Tourism Management', 'Bachelor of Business Administration - International Hospitality and Tourism Management.'],

    // School of Engineering
    ['School of Engineering', 'Department of Agricultural and Food Engineering', 'Engineering Diploma in Agricultural Engineering, BSc in Food Engineering, Minor in Food Packaging and Distribution, Minor in Sustainable Food Security, MSc in Food Engineering, MSc in Enology.'],
    ['School of Engineering', 'Department of Biomedical Engineering', 'Bachelor of Engineering in Biomedical Engineering, Minor in Biomedical Engineering, Master of Science in Biomedical Engineering. Credit: $406/credit.'],
    ['School of Engineering', 'Department of Chemical and Petroleum Engineering', 'Bachelor of Engineering in Chemical Engineering, Minor in Petroleum and Natural Gas Engineering, Minor in Process Engineering, Master of Science in Chemical Engineering, Master of Science in Petroleum Engineering. Credit: $406/credit.'],
    ['School of Engineering', 'Department of Civil Engineering', 'Bachelor of Engineering in Civil Engineering, Minor in Building Simulation, Master of Science in Civil Engineering. Credit: $406/credit.'],
    ['School of Engineering', 'Department of Electrical, Telecommunications and Computer Engineering', 'Bachelor of Engineering in Computer Engineering, Bachelor of Engineering in Electrical and Electronics Engineering, Bachelor of Engineering in Telecommunications Engineering, Minors in Computer Engineering and Electrical Installation, Master of Science in Computer Engineering, MSc in Electrical and Electronics Engineering, MSc in Communication Engineering. Credit: $406/credit.'],
    ['School of Engineering', 'Department of Mechanical Engineering', 'Bachelor of Engineering in Mechanical Engineering, Minor in Material Sciences and Engineering, Master of Science in Mechanical Engineering. Credit: $406/credit.'],

    // School of Architecture and Design
    ['School of Architecture and Design', 'Department of Architecture', 'Bachelor and Master in Architecture (Combined 5-year program), Minor in Art and Architecture History. NAAB internationally certified. Credit: $340/credit.'],
    ['School of Architecture and Design', 'Department of Interior Design', 'Bachelor of Arts in Design and Applied Arts, Minor in Interior Design, Master in Interior Architecture. Credit: $320/credit.'],
    ['School of Architecture and Design', 'Department of Design and Digital Media', 'Bachelor of Arts in Communication and Visual Art, Bachelor of Arts in Digital Media, Master of Arts in Communication and Visual Arts, Master of Arts in Digital Media, Master of Arts in Contemporary Art. Credit: $320/credit.'],

    // School of Law
    ['School of Law and Political Sciences', 'Department of Law', 'Law Degree (4 years, French), Minor in Human Rights, Minor in Public Administration, Master of Laws in Private Law, Master of Laws in Public Law, Master of Laws in Business Law (with Univ. of Poitiers), Master of Laws in International and Comparative Law (with Indiana Univ.-Purdue), Master of Laws in International Contracts (with Univ. of Montpellier), Master of Arts in Criminology, PhD in Law. Credit: $233/credit.'],
    ['School of Law and Political Sciences', 'Department of Political Sciences and International Relations', 'Bachelor of Arts in International Relations, Minor in Middle Eastern Studies, Master of Arts in Diplomacy and International Security, Master of Arts in Middle Eastern Studies, Master of Arts in Political Sciences - International Relations. Credit: $220/credit.'],

    // School of Medicine
    ['School of Medicine and Medical Sciences', 'Department of Basic Health Sciences', 'Bachelor of Science in Fundamental Health Sciences (110 credits for Sophomore level, 140 credits for Freshman level). Courses include Biology, Chemistry, Physics, Biochemistry, Mathematics, Statistics.'],
    ['School of Medicine and Medical Sciences', 'Department of Medical Sciences', 'Doctor of Medicine (MD) - 7 years, 120 credits for MED1-MED4 stages. Training at Notre Dame de Secours (NDS) University Hospital.'],
    ['School of Medicine and Medical Sciences', 'Department of Doctoral Studies - Medical Specializations', 'Diplomas of Specialized Studies in: Anatomical Pathology, Anesthesiology, Cardiology, Cardiovascular and Thoracic Surgery, Dermatology, Emergency Medicine, Endocrinology and Metabolic Disorders, ENT, Gastroenterology, General Surgery, Hematology-Oncology, Infectious Diseases, Internal Medicine and Clinical Immunology, Laboratory Medicine, Neonatology, Nephrology, Neurology, Neurosurgery, Obstetrics and Gynecology, Ophthalmology, Orthopedic Surgery, Pediatrics, Psychiatry, Pulmonology, Radiology, Urology. Also: University Diploma in Multiple Sclerosis.'],

    // School of Music
    ['School of Music and Performing Arts', 'Department of Music', 'Bachelor of Arts in Music (Musicology, Music Education, Sacred Music, Music Industry, Music Therapy, Ethnomusicology), Bachelor in Higher and Specialized Music Education (Music Composition, Musical Instrument, Singing, Solfeggio), Bachelor in Music Industry, Research Master in Music, PhD in Music and Higher and Specialized Music Education.'],
    ['School of Music and Performing Arts', 'Department of Performing Arts', 'Bachelor of Arts in Performing Arts, Master of Arts in Performing Arts, PhD in Theater.'],

    // Pontifical School of Theology
    ['Pontifical School of Theology', 'Department of Theology', 'Bachelor of Arts in Theology, Master of Arts in Theology, PhD in Theology.'],

    // Higher Institute of Nursing Sciences
    ['Higher Institute of Nursing Sciences', 'Department of Nursing Sciences', 'Bachelor of Science in Nursing Sciences (3 years). University institute since 1999. Located in Jbeil.'],

    // Faculty of Arts and Sciences - Arts
    ['Faculty of Arts and Sciences', 'Department of Communication Arts', 'Bachelor of Arts in Cinema and Television ($320/credit), Master of Arts in Cinema and Television, PhD in Visual Arts. Also: Bachelor and Master in Journalism and Communication ($220/credit), Master in E-Journalism and E-Communication.'],
    ['Faculty of Arts and Sciences', 'Department of Conservation, Restoration of Cultural Property and Sacred Art', 'Bachelor and Master and PhD in Conservation, Restoration of Cultural Property and Sacred Art. Emphases: Stone materials/mosaics, Paintings on textile/wood, Manuscripts and archives, Sacred Art.'],
    ['Faculty of Arts and Sciences', 'Department of Education', 'Bachelor in Education - Basic Education, Bachelor in Education - Early Childhood Education, Teaching Diploma (14 options: Arabic, Chemistry, CS, Education, English, French, History, Life Sciences, Math, Music, Philosophy, Physics, Social Sciences, Visual Arts), Master in Education (5 emphases), PhD in Education Sciences.'],
    ['Faculty of Arts and Sciences', 'Department of Journalism and Communication', 'Bachelor of Arts in Journalism and Communication, Master of Arts in E-Journalism and E-Communication, Master of Arts in Journalism and Communication.'],
    ['Faculty of Arts and Sciences', 'Institute of History and Archeology', 'Bachelor of Arts in History, Master of Arts in History, Master of Arts in Information Studies, PhD in History, PhD in Archeology and Art History.'],
    ['Faculty of Arts and Sciences', 'Department of Languages and Literatures', 'Bachelors in Arabic, English, French Language and Literature, and Modern Languages and Translation. Diploma in Interpretation. Masters in Arabic, English, French, and Translation. PhDs in Arabic, English, French, and Language Sciences and Traductology.'],
    ['Faculty of Arts and Sciences', 'Institute of Liturgy', 'Bachelor of Arts in Liturgy, Online Diploma in Liturgy, Master of Arts in Liturgy, PhD in Liturgy.'],
    ['Faculty of Arts and Sciences', 'Department of Performing Arts', 'Bachelor of Arts in Performing Arts (Theatre, Music and Theatre emphases), Minor in Theater, Master of Arts in Performing Arts (Drama Therapy, Theatre and Drama Studies, Creative Production tracks), PhD in Theatre.'],
    ['Faculty of Arts and Sciences', 'Department of Philosophy', 'Bachelor of Arts in Philosophy, Minor in Philosophy, Master of Arts in Philosophy (Philosophical Anthropology, Political Philosophy and Ethics), PhD in Philosophy.'],
    ['Faculty of Arts and Sciences', 'Department of Psychology and Social Sciences', 'Bachelor in Psychology (Clinical/Industrial emphases), Bachelor in Social Sciences, Minors in Psychology/Sociology/Social Intervention, Master in Intervention and Social Work, Master in Psychology (Clinical/Industrial/School), Master in Social Sciences, PhD in Psychology, PhD in Social Sciences.'],
    ['Faculty of Arts and Sciences', 'Department of Religious and Oriental Sciences', 'Bachelor of Arts in Religious and Pastoral Education, Master of Arts in Religious Sciences.'],

    // Faculty of Arts and Sciences - Sciences
    ['Faculty of Arts and Sciences', 'Department of Computer Science and IT', 'Bachelor of Science in Computer Science, Bachelor of Science in Information Technology, Minor in Web and Mobile Programming, Master of Science in Computer Science. Credit: $350/credit.'],
    ['Faculty of Arts and Sciences', 'Department of Biology', 'Bachelor of Science in Biology, Master of Science in Biology (Molecular and Cellular Genetics, Physiology and Physiopathology), Master of Science in Neuroscience and Biotechnology, PhD in Life and Earth Sciences. Credit: $350/credit.'],
    ['Faculty of Arts and Sciences', 'Department of Chemistry and Biochemistry', 'Bachelor in Biochemistry, Bachelor in Chemistry, Master in Biochemistry (Pharmacology/Cosmetology, Applied Biochemistry), Master in Chemistry (Industrial Processes, Environmental Risks), Master in Environmental Technologies, PhD in Chemistry. Credit: $350/credit.'],
    ['Faculty of Arts and Sciences', 'Department of Mathematics', 'Bachelor of Science in Actuarial and Financial Mathematics, Master of Science in Actuarial and Financial Mathematics. Credit: $350/credit.'],
    ['Faculty of Arts and Sciences', 'Department of Nutrition and Food Sciences', 'Bachelor of Science in Human Nutrition and Dietetics (English and French tracks), Master of Science in Nutrition (Clinical Nutrition, Nutrition and Public Health, Food Service Management), PhD in Agriculture and Food Sciences. Credit: $305/credit.'],
  ];

  departments.forEach(d => deptStmt.run(...d));
  console.log('✓ Inserted departments');

  // ==================== PROGRAMS ====================
  const programStmt = db.prepare(`
    INSERT OR IGNORE INTO programs (department_id, name, degree_type, duration_years, credits_required, language, description)
    VALUES ((SELECT id FROM departments WHERE name = ?), ?, ?, ?, ?, ?, ?)
  `);

  const programs = [
    // Business School
    ['Department of Business Administration', 'Bachelor of Business Administration', 'Bachelor', 3, 99, 'English', 'General BBA. Emphases: Audit, Finance (CFA Path), Business Computing, Management and Entrepreneurship, Marketing, Transport and Logistics.'],
    ['Department of Business Administration', 'Bachelor of Business Administration - International Hospitality and Tourism Management', 'Bachelor', 3, 99, 'English', 'BBA specializing in hospitality and tourism management.'],
    ['Department of Business Administration', 'Master of Business Administration (MBA)', 'Master', 2, 60, 'English', 'MBA with emphases in Audit, Finance, Marketing, Management and International Affairs, Human Resources, Financial Engineering.'],
    ['Department of Business Administration', 'Master of Business Administration - Management and International Affairs', 'Master', 2, 60, 'English', 'MBA track focusing on management and international business.'],
    ['Department of Business Administration', 'Master of Business Administration - Human Resources', 'Master', 2, 60, 'English', 'MBA track focusing on human resources management.'],
    ['Department of Business Administration', 'Master of Business Administration - Financial Engineering', 'Master', 2, 60, 'English', 'MBA track focusing on financial engineering.'],
    ['Department of Business Administration', 'PhD in Business', 'PhD', 3, 90, 'English', 'Doctoral program in business administration.'],

    // School of Engineering
    ['Department of Agricultural and Food Engineering', 'Engineering Diploma in Agricultural Engineering', 'Bachelor', 3, 99, 'French', '3-year engineering diploma in agricultural engineering. Credit: $233/credit.'],
    ['Department of Agricultural and Food Engineering', 'Bachelor of Science in Food Engineering', 'Bachelor', 3, 99, 'French', '3-year BSc in Food Engineering. Credit: $305/credit.'],
    ['Department of Agricultural and Food Engineering', 'Master of Science in Food Engineering', 'Master', 2, 60, 'French', '2-year MSc in Food Engineering.'],
    ['Department of Agricultural and Food Engineering', 'Master of Science in Enology', 'Master', 2, 60, 'French', '2-year MSc in Enology (wine science).'],
    ['Department of Biomedical Engineering', 'Bachelor of Engineering in Biomedical Engineering', 'Bachelor', 3, 99, 'English', '3-year Bachelor in Biomedical Engineering. Credit: $406/credit.'],
    ['Department of Biomedical Engineering', 'Master of Science in Biomedical Engineering', 'Master', 2, 60, 'English', '2-year Master in Biomedical Engineering.'],
    ['Department of Chemical and Petroleum Engineering', 'Bachelor of Engineering in Chemical Engineering', 'Bachelor', 3, 99, 'English', '3-year Bachelor in Chemical Engineering. Credit: $406/credit.'],
    ['Department of Chemical and Petroleum Engineering', 'Master of Science in Chemical Engineering', 'Master', 2, 60, 'English', '2-year Master in Chemical Engineering.'],
    ['Department of Chemical and Petroleum Engineering', 'Master of Science in Petroleum Engineering', 'Master', 2, 60, 'English', '2-year Master in Petroleum Engineering.'],
    ['Department of Civil Engineering', 'Bachelor of Engineering in Civil Engineering', 'Bachelor', 3, 99, 'English', '3-year Bachelor in Civil Engineering. Credit: $406/credit.'],
    ['Department of Civil Engineering', 'Master of Science in Civil Engineering', 'Master', 2, 60, 'English', '2-year Master in Civil Engineering.'],
    ['Department of Electrical, Telecommunications and Computer Engineering', 'Bachelor of Engineering in Computer Engineering', 'Bachelor', 3, 99, 'English', '3-year Bachelor in Computer Engineering. Credit: $406/credit.'],
    ['Department of Electrical, Telecommunications and Computer Engineering', 'Bachelor of Engineering in Electrical and Electronics Engineering', 'Bachelor', 3, 99, 'English', '3-year Bachelor in Electrical and Electronics Engineering. Credit: $406/credit.'],
    ['Department of Electrical, Telecommunications and Computer Engineering', 'Bachelor of Engineering in Telecommunications Engineering', 'Bachelor', 3, 99, 'English', '3-year Bachelor in Telecommunications Engineering. Credit: $406/credit.'],
    ['Department of Electrical, Telecommunications and Computer Engineering', 'Master of Science in Computer Engineering', 'Master', 2, 60, 'English', '2-year Master in Computer Engineering.'],
    ['Department of Electrical, Telecommunications and Computer Engineering', 'Master of Science in Electrical and Electronics Engineering', 'Master', 2, 60, 'English', '2-year Master in Electrical and Electronics Engineering.'],
    ['Department of Electrical, Telecommunications and Computer Engineering', 'Master of Science in Communication Engineering', 'Master', 2, 60, 'English', '2-year Master in Communication Engineering.'],
    ['Department of Mechanical Engineering', 'Bachelor of Engineering in Mechanical Engineering', 'Bachelor', 3, 99, 'English', '3-year Bachelor in Mechanical Engineering. Credit: $406/credit.'],
    ['Department of Mechanical Engineering', 'Master of Science in Mechanical Engineering', 'Master', 2, 60, 'English', '2-year Master in Mechanical Engineering.'],

    // School of Architecture and Design
    ['Department of Architecture', 'Bachelor and Master in Architecture (Combined Program)', 'Bachelor/Master', 5, 150, 'French', 'Combined 5-year program leading to both Bachelor and Master in Architecture. NAAB internationally certified.'],
    ['Department of Interior Design', 'Bachelor of Arts in Design and Applied Arts', 'Bachelor', 3, 99, 'French', '3-year Bachelor in Interior Design and Applied Arts. Credit: $320/credit.'],
    ['Department of Interior Design', 'Master in Interior Architecture', 'Master', 2, 60, 'French', '2-year Master in Interior Architecture.'],
    ['Department of Design and Digital Media', 'Bachelor of Arts in Communication and Visual Art', 'Bachelor', 3, 99, 'French', '3-year Bachelor in Communication and Visual Arts. Credit: $320/credit.'],
    ['Department of Design and Digital Media', 'Bachelor of Arts in Digital Media', 'Bachelor', 3, 99, 'French', '3-year Bachelor in Digital Media. Credit: $320/credit.'],
    ['Department of Design and Digital Media', 'Master of Arts in Communication and Visual Arts', 'Master', 2, 60, 'French', '2-year Master in Communication and Visual Arts.'],
    ['Department of Design and Digital Media', 'Master of Arts in Digital Media', 'Master', 2, 60, 'French', '2-year Master in Digital Media.'],
    ['Department of Design and Digital Media', 'Master of Arts in Contemporary Art', 'Master', 2, 60, 'French', '2-year Master in Contemporary Art.'],

    // School of Law
    ['Department of Law', 'Law Degree', 'Bachelor', 4, 120, 'French', '4-year Law Degree taught in French. Credit: $233/credit.'],
    ['Department of Law', 'Master of Laws in Private Law', 'Master', 2, 60, 'French', '2-year Master in Private Law.'],
    ['Department of Law', 'Master of Laws in Public Law', 'Master', 2, 60, 'French', '2-year Master in Public Law.'],
    ['Department of Law', 'Master of Laws in Business Law', 'Master', 2, 60, 'French', '2-year Master in Business Law. Double degree with University of Poitiers (France).'],
    ['Department of Law', 'Master of Laws in International and Comparative Law', 'Master', 2, 60, 'English', '2-year Master with Indiana University-Purdue University (USA). LL.M. in International and Comparative Law.'],
    ['Department of Law', 'Master of Laws in International Contracts', 'Master', 2, 60, 'French', '2-year Master in International Contracts. Double degree with University of Montpellier (France).'],
    ['Department of Law', 'Master of Arts in Criminology', 'Master', 2, 60, 'French', '2-year Master in Criminology.'],
    ['Department of Law', 'PhD in Law', 'PhD', 3, 90, 'French', 'Doctoral program in Law.'],
    ['Department of Political Sciences and International Relations', 'Bachelor of Arts in International Relations', 'Bachelor', 3, 99, 'English', '3-year Bachelor in International Relations. Credit: $220/credit.'],
    ['Department of Political Sciences and International Relations', 'Master of Arts in Diplomacy and International Security', 'Master', 2, 60, 'English', '2-year Master in Diplomacy and International Security.'],
    ['Department of Political Sciences and International Relations', 'Master of Arts in Middle Eastern Studies', 'Master', 2, 60, 'English', '2-year Master in Middle Eastern Studies.'],
    ['Department of Political Sciences and International Relations', 'Master of Arts in Political Sciences - International Relations', 'Master', 2, 60, 'English', '2-year Master in Political Sciences with International Relations track.'],

    // School of Medicine
    ['Department of Basic Health Sciences', 'Bachelor of Science in Fundamental Health Sciences', 'Bachelor', 3, 110, 'French', '110 credits for Sophomore level (140 for Freshman level). Prepares students for medical and health-related specialties.'],
    ['Department of Medical Sciences', 'Doctor of Medicine (MD)', 'PhD', 7, 336, 'French', '7-year MD program. Stages MED1-MED4. Clinical training at Notre Dame de Secours (NDS) University Hospital in Jbeil. Credit: $442/credit.'],

    // School of Music
    ['Department of Music', 'Bachelor of Arts in Music', 'Bachelor', 3, 99, 'French', 'Emphases: Musicology, Music Education, Sacred Music, Music Industry, Music Therapy, Ethnomusicology.'],
    ['Department of Music', 'Bachelor of Arts in Higher and Specialized Music Education', 'Bachelor', 3, 99, 'French', 'Emphases: Music Composition, Musical Instrument, Singing (Arabic/Classical), Solfeggio/Dictation.'],
    ['Department of Music', 'Bachelor of Arts in Music - Music Industry', 'Bachelor', 3, 99, 'French', 'Specialization in music industry and production.'],
    ['Department of Music', 'Research Master in Music', 'Master', 2, 60, 'French', 'Emphases: Musicology, Music Education.'],
    ['Department of Music', 'PhD in Music and Higher and Specialized Music Education', 'PhD', 3, 90, 'French', 'Doctoral program in Music.'],
    ['Department of Performing Arts', 'Bachelor of Arts in Performing Arts', 'Bachelor', 3, 99, 'French', '3-year Bachelor in Performing Arts (Theatre, Music and Theatre).'],
    ['Department of Performing Arts', 'Master of Arts in Performing Arts', 'Master', 2, 60, 'French', 'Tracks: Drama Therapy, Theatre and Drama Studies, Creative Production for Performing Arts.'],
    ['Department of Performing Arts', 'PhD in Theater', 'PhD', 3, 90, 'French', 'Doctoral program in Theater.'],

    // Pontifical School of Theology
    ['Department of Theology', 'Bachelor of Arts in Theology', 'Bachelor', 3, 99, 'French', '3-year Bachelor in Theology. Credit: $220/credit.'],
    ['Department of Theology', 'Master of Arts in Theology', 'Master', 2, 60, 'French', '2-year Master in Theology.'],
    ['Department of Theology', 'PhD in Theology', 'PhD', 3, 90, 'French', 'Doctoral program in Theology.'],

    // Higher Institute of Nursing Sciences
    ['Department of Nursing Sciences', 'Bachelor of Science in Nursing Sciences', 'Bachelor', 3, 99, 'French', '3-year Bachelor in Nursing Sciences. Located in Jbeil. Affiliated to School of Medicine.'],

    // Faculty of Arts and Sciences - Arts
    ['Department of Communication Arts', 'Bachelor of Arts in Cinema and Television', 'Bachelor', 3, 99, 'French', '3-year Bachelor in Cinema and Television. Credit: $320/credit.'],
    ['Department of Communication Arts', 'Master of Arts in Cinema and Television', 'Master', 2, 60, 'French', '2-year Master in Cinema and Television.'],
    ['Department of Communication Arts', 'PhD in Visual Arts', 'PhD', 3, 90, 'French', 'Doctoral program in Visual Arts.'],
    ['Department of Conservation, Restoration of Cultural Property and Sacred Art', 'Bachelor of Arts in Conservation, Restoration of Cultural Property and Sacred Art', 'Bachelor', 3, 99, 'French', 'Emphases: Stone/mosaics, Paintings/wood, Manuscripts/archives, Sacred Art.'],
    ['Department of Conservation, Restoration of Cultural Property and Sacred Art', 'Master of Arts in Conservation, Restoration of Cultural Property and Sacred Art', 'Master', 2, 60, 'French', '2-year Master in Conservation and Sacred Art.'],
    ['Department of Education', 'Bachelor of Arts in Education - Basic Education', 'Bachelor', 3, 99, 'French', '3-year Bachelor in Basic Education.'],
    ['Department of Education', 'Bachelor of Arts in Education - Early Childhood Education', 'Bachelor', 3, 99, 'French', '3-year Bachelor in Early Childhood Education.'],
    ['Department of Education', 'Master of Arts in Education', 'Master', 2, 60, 'French', 'Emphases: Basic Education, Administration, Technology, Special Needs Support, Pedagogical Coordination.'],
    ['Department of Journalism and Communication', 'Bachelor of Arts in Journalism and Communication', 'Bachelor', 3, 99, 'French', '3-year Bachelor in Journalism. Credit: $220/credit.'],
    ['Department of Journalism and Communication', 'Master of Arts in E-Journalism and E-Communication', 'Master', 2, 60, 'French', '2-year Master in digital journalism.'],
    ['Department of Journalism and Communication', 'Master of Arts in Journalism and Communication', 'Master', 2, 60, 'French', '2-year Master in Journalism and Communication.'],
    ['Institute of History and Archeology', 'Bachelor of Arts in History', 'Bachelor', 3, 99, 'French', '3-year Bachelor in History.'],
    ['Institute of History and Archeology', 'Master of Arts in History', 'Master', 2, 60, 'French', '2-year Master in History.'],
    ['Institute of History and Archeology', 'PhD in Archeology and Art History', 'PhD', 3, 90, 'French', 'Doctoral program in Archeology and Art History.'],
    ['Department of Languages and Literatures', 'Bachelor of Arts in Arabic Language and Literature', 'Bachelor', 3, 99, 'Arabic', '3-year Bachelor in Arabic Language and Literature.'],
    ['Department of Languages and Literatures', 'Bachelor of Arts in English Language and Literature', 'Bachelor', 3, 99, 'English', '3-year Bachelor in English Language and Literature.'],
    ['Department of Languages and Literatures', 'Bachelor of Arts in French Language and Literature', 'Bachelor', 3, 99, 'French', '3-year Bachelor in French Language and Literature.'],
    ['Department of Languages and Literatures', 'Bachelor of Arts in Modern Languages and Translation', 'Bachelor', 3, 99, 'French', '3-year Bachelor in Modern Languages and Translation.'],
    ['Department of Philosophy', 'Bachelor of Arts in Philosophy', 'Bachelor', 3, 99, 'French', '3-year Bachelor in Philosophy.'],
    ['Department of Philosophy', 'Master of Arts in Philosophy', 'Master', 2, 60, 'French', 'Emphases: Philosophical Anthropology, Political Philosophy and Ethics.'],
    ['Department of Psychology and Social Sciences', 'Bachelor of Arts in Psychology', 'Bachelor', 3, 99, 'French', 'Emphases: Clinical Psychology, Industrial Psychology.'],
    ['Department of Psychology and Social Sciences', 'Bachelor of Arts in Social Sciences', 'Bachelor', 3, 99, 'French', '3-year Bachelor in Social Sciences.'],
    ['Department of Psychology and Social Sciences', 'Master of Arts in Psychology', 'Master', 2, 60, 'French', 'Emphases: Clinical Psychology, Industrial Psychology, School Psychology.'],
    ['Department of Psychology and Social Sciences', 'Master of Arts in Intervention and Social Work', 'Master', 2, 60, 'French', '2-year Master in Social Work and Intervention.'],

    // Faculty of Arts and Sciences - Sciences
    ['Department of Computer Science and IT', 'Bachelor of Science in Computer Science', 'Bachelor', 3, 99, 'English', '3-year BSc in Computer Science. School of Computer Science within Faculty of Arts and Sciences. Credit: $350/credit.'],
    ['Department of Computer Science and IT', 'Bachelor of Science in Information Technology', 'Bachelor', 3, 99, 'English', '3-year BSc in Information Technology. Credit: $350/credit.'],
    ['Department of Computer Science and IT', 'Master of Science in Computer Science', 'Master', 2, 60, 'English', '2-year MSc in Computer Science.'],
    ['Department of Biology', 'Bachelor of Science in Biology', 'Bachelor', 3, 99, 'French', '3-year BSc in Biology. Credit: $350/credit.'],
    ['Department of Biology', 'Master of Science in Biology', 'Master', 2, 60, 'French', 'Emphases: Molecular and Cellular Genetics, Physiology and Physiopathology.'],
    ['Department of Biology', 'Master of Science in Neuroscience and Biotechnology', 'Master', 2, 60, 'French', '2-year Master in Neuroscience and Biotechnology.'],
    ['Department of Chemistry and Biochemistry', 'Bachelor of Science in Biochemistry', 'Bachelor', 3, 99, 'French', '3-year BSc in Biochemistry. Credit: $350/credit.'],
    ['Department of Chemistry and Biochemistry', 'Bachelor of Science in Chemistry', 'Bachelor', 3, 99, 'French', '3-year BSc in Chemistry. Credit: $350/credit.'],
    ['Department of Chemistry and Biochemistry', 'Master of Science in Biochemistry', 'Master', 2, 60, 'French', 'Emphases: Pharmacology and Cosmetology, Applied Biochemistry.'],
    ['Department of Chemistry and Biochemistry', 'Master of Science in Chemistry', 'Master', 2, 60, 'French', 'Emphases: Industrial Processes, Environmental Risks and Waste Treatment.'],
    ['Department of Mathematics', 'Bachelor of Science in Actuarial and Financial Mathematics', 'Bachelor', 3, 99, 'French', '3-year BSc in Actuarial and Financial Mathematics. Credit: $350/credit.'],
    ['Department of Mathematics', 'Master of Science in Actuarial and Financial Mathematics', 'Master', 2, 60, 'French', '2-year Master in Actuarial and Financial Mathematics.'],
    ['Department of Nutrition and Food Sciences', 'Bachelor of Science in Human Nutrition and Dietetics (English)', 'Bachelor', 3, 99, 'English', '3-year Bachelor in Nutrition and Dietetics (English track). Credit: $305/credit.'],
    ['Department of Nutrition and Food Sciences', 'Bachelor of Science in Human Nutrition and Dietetics (French)', 'Bachelor', 3, 99, 'French', '3-year Bachelor in Nutrition and Dietetics (French track). Credit: $305/credit.'],
    ['Department of Nutrition and Food Sciences', 'Master of Science in Nutrition', 'Master', 2, 60, 'French', 'Options: Clinical Nutrition, Nutrition and Public Health, Food Service Management.'],
  ];

  programs.forEach(p => programStmt.run(...p));
  console.log('✓ Inserted programs');

  // ==================== COURSES ====================
  const courseStmt = db.prepare(`
    INSERT OR IGNORE INTO courses (program_id, code, name, credits, semester, year_level, is_mandatory, description)
    VALUES ((SELECT id FROM programs WHERE name = ?), ?, ?, ?, ?, ?, ?, ?)
  `);

  const courses = [
    // Bachelor of Science in Computer Science - Year 1
    ['Bachelor of Science in Computer Science', 'CS101', 'Introduction to Programming', 3, 'Fall', 1, 1, 'Programming fundamentals using Python: variables, control flow, functions, and basic algorithms.'],
    ['Bachelor of Science in Computer Science', 'CS102', 'Data Structures', 3, 'Spring', 1, 1, 'Arrays, linked lists, stacks, queues, trees, graphs, and algorithm analysis.'],
    ['Bachelor of Science in Computer Science', 'MATH101', 'Calculus I', 3, 'Fall', 1, 1, 'Limits, derivatives, and introduction to integration.'],
    ['Bachelor of Science in Computer Science', 'MATH102', 'Calculus II', 3, 'Spring', 1, 1, 'Integration techniques, sequences and series.'],
    ['Bachelor of Science in Computer Science', 'MATH201', 'Linear Algebra', 3, 'Fall', 2, 1, 'Vectors, matrices, linear transformations, and eigenvalues.'],
    ['Bachelor of Science in Computer Science', 'MATH202', 'Discrete Mathematics', 3, 'Spring', 2, 1, 'Logic, sets, relations, graph theory, and combinatorics.'],
    // Year 2
    ['Bachelor of Science in Computer Science', 'CS201', 'Algorithms and Complexity', 3, 'Fall', 2, 1, 'Algorithm design: divide and conquer, dynamic programming, greedy. Time and space complexity.'],
    ['Bachelor of Science in Computer Science', 'CS202', 'Database Systems', 3, 'Spring', 2, 1, 'Relational databases, SQL, design, normalization, and transactions.'],
    ['Bachelor of Science in Computer Science', 'CS203', 'Operating Systems', 3, 'Fall', 2, 1, 'Process management, memory management, file systems, and concurrency.'],
    ['Bachelor of Science in Computer Science', 'CS204', 'Computer Architecture', 3, 'Spring', 2, 1, 'CPU design, memory hierarchy, instruction sets, and computer organization.'],
    ['Bachelor of Science in Computer Science', 'STAT201', 'Probability and Statistics', 3, 'Both', 2, 1, 'Probability theory, distributions, statistical inference, and data analysis.'],
    // Year 3
    ['Bachelor of Science in Computer Science', 'CS301', 'Software Engineering', 3, 'Fall', 3, 1, 'Software development lifecycle, design patterns, testing, agile methodologies, project management.'],
    ['Bachelor of Science in Computer Science', 'CS302', 'Computer Networks', 3, 'Spring', 3, 1, 'Network protocols, TCP/IP, routing, security, and network programming.'],
    ['Bachelor of Science in Computer Science', 'CS303', 'Artificial Intelligence', 3, 'Spring', 3, 1, 'Search algorithms, knowledge representation, machine learning basics, and neural networks.'],
    ['Bachelor of Science in Computer Science', 'CS304', 'Web Development', 3, 'Fall', 3, 1, 'Front-end and back-end web development: HTML, CSS, JavaScript, and frameworks.'],
    ['Bachelor of Science in Computer Science', 'CS305', 'Mobile Application Development', 3, 'Spring', 3, 0, 'Mobile app development for iOS and Android platforms.'],
    ['Bachelor of Science in Computer Science', 'CS306', 'Cybersecurity Fundamentals', 3, 'Fall', 3, 0, 'Security principles, cryptography, network security, and ethical hacking basics.'],
    ['Bachelor of Science in Computer Science', 'CS307', 'Machine Learning', 3, 'Spring', 3, 0, 'Supervised and unsupervised learning, regression, classification, neural networks.'],
    ['Bachelor of Science in Computer Science', 'CS399', 'Final Year Project', 6, 'Both', 3, 1, 'Capstone project demonstrating mastery of computer science concepts. Required for graduation.'],
  ];

  courses.forEach(c => courseStmt.run(...c));
  console.log('✓ Inserted courses');

  // ==================== PREREQUISITES ====================
  const prereqStmt = db.prepare(`
    INSERT OR IGNORE INTO prerequisites (course_id, prerequisite_course_id)
    VALUES (
      (SELECT id FROM courses WHERE code = ?),
      (SELECT id FROM courses WHERE code = ?)
    )
  `);

  const prerequisites = [
    ['CS102', 'CS101'],
    ['CS201', 'CS102'],
    ['CS202', 'CS102'],
    ['CS203', 'CS101'],
    ['CS204', 'CS101'],
    ['CS301', 'CS201'],
    ['CS301', 'CS202'],
    ['CS302', 'CS203'],
    ['CS303', 'CS201'],
    ['CS304', 'CS102'],
    ['CS305', 'CS304'],
    ['CS306', 'CS302'],
    ['CS307', 'CS201'],
    ['CS307', 'STAT201'],
    ['CS399', 'CS301'],
    ['MATH102', 'MATH101'],
    ['MATH201', 'MATH101'],
    ['MATH202', 'CS101'],
    ['STAT201', 'MATH101'],
  ];

  prerequisites.forEach(p => prereqStmt.run(...p));
  console.log('✓ Inserted prerequisites');

  // ==================== CONTACTS ====================
  const contactStmt = db.prepare(`
    INSERT OR IGNORE INTO contacts (department_name, email, phone, office_location, office_hours, category)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  const contacts = [
    ['Admissions Office', 'admissions@usek.edu.lb', '+961 9 600 050', 'Main Building, Ground Floor', 'Mon-Fri 8:00am-4:00pm', 'Administrative'],
    ['Admissions WhatsApp - New Students', null, '+961 81 124 984', null, 'Mon-Fri 8:00am-4:00pm', 'Administrative'],
    ['Admissions WhatsApp - Application Follow-up', null, '+961 71 061 647', null, 'Mon-Fri 8:00am-4:00pm', 'Administrative'],
    ['Registrar Office', 'registrar@usek.edu.lb', '+961 9 600 000', 'Main Building, First Floor', 'Mon-Fri 8:00am-4:00pm', 'Administrative'],
    ['Student Affairs Office (SAO)', 'sao@usek.edu.lb', '+961 9 600 000', 'Student Center', 'Mon-Fri 8:00am-5:00pm', 'Student Services'],
    ['Financial Aid Office', 'supportcenter@usek.edu.lb', '+961 9 600 000', 'Main Building', 'Mon-Fri 9:00am-4:00pm', 'Administrative'],
    ['Career Center', 'careers@usek.edu.lb', '+961 9 600 000', 'Student Center', 'Mon-Fri 8:00am-5:00pm', 'Student Services'],
    ['Counseling and Accessibility Office (CAO)', 'cao@usek.edu.lb', '+961 9 600 000', 'Student Center', 'Mon-Fri 8:00am-5:00pm', 'Student Services'],
    ['IT User Support (EITS)', 'helpdesk@usek.edu.lb', '+961 9 600 000', 'Technology Building', 'Mon-Fri 8:00am-6:00pm', 'Student Services'],
    ['USEK Library', 'library@usek.edu.lb', '+961 9 600 000', 'Library Building', 'Mon-Sat 8:00am-8:00pm', 'Student Services'],
    ['University Chaplain Office', null, '+961 9 600 000', 'Main Campus', 'Mon-Fri 8:00am-5:00pm', 'Student Services'],
    ['Doctoral College', 'codoc@usek.edu.lb', '+961 9 600 000', 'Main Building', 'Mon-Fri 8:00am-5:00pm', 'Academic'],
    ['USEK Continuing Learning Center (UCLC)', 'uclc@usek.edu.lb', '+961 9 600 000', 'Main Campus', 'Mon-Fri 8:00am-5:00pm', 'Academic'],
    ['Accounts Receivable', 'accountsreceivable@usek.edu.lb', '+961 9 600 000', 'Main Building', 'Mon-Fri 8:00am-4:00pm', 'Administrative'],
    ['School of Engineering', 'soe@usek.edu.lb', '+961 9 600 960', 'Engineering Building, Kaslik', 'Mon-Fri 8:00am-5:00pm', 'Academic'],
    ['Business School', 'business@usek.edu.lb', '+961 9 600 000', 'Business Building, Kaslik', 'Mon-Fri 8:00am-5:00pm', 'Academic'],
    ['Faculty of Arts and Sciences', 'fas@usek.edu.lb', '+961 9 600 000', 'Arts and Sciences Building, Kaslik', 'Mon-Fri 8:00am-5:00pm', 'Academic'],
    ['School of Law and Political Sciences', 'law@usek.edu.lb', '+961 9 600 000', 'Law Building, Kaslik', 'Mon-Fri 8:00am-5:00pm', 'Academic'],
    ['School of Medicine and Medical Sciences', 'medicine@usek.edu.lb', '+961 9 600 000', 'François Bassil Medical Building, Hboub, Jbeil', 'Mon-Fri 8:00am-5:00pm', 'Academic'],
    ['Higher Institute of Nursing Sciences', 'nursing@usek.edu.lb', '+961 9 600 000', 'Jbeil (Byblos)', 'Mon-Fri 8:00am-5:00pm', 'Academic'],
    ['USEK Main', null, '+961 9 600 000', 'Kaslik, Jounieh, Lebanon', null, 'Administrative'],
    ['USEK Fax', null, '+961 9 600 100', 'Kaslik, Jounieh, Lebanon', null, 'Administrative'],
    ['RUC Chekka (North Campus)', null, '+961 9 600 000', 'Chekka, North Lebanon (65 km north of Beirut)', 'Mon-Fri 8:00am-5:00pm', 'Administrative'],
    ['RUC Rmeich (South Campus)', null, '+961 9 600 000', 'Rmeich, South Lebanon (115 km south of Beirut)', 'Mon-Fri 8:00am-5:00pm', 'Administrative'],
    ['RUC Zahle (East Campus)', null, '+961 9 600 000', 'Zahle, Bekaa Valley (55 km east of Beirut)', 'Mon-Fri 8:00am-5:00pm', 'Administrative'],
  ];

  contacts.forEach(c => contactStmt.run(...c));
  console.log('✓ Inserted contacts');

  // ==================== EVENTS ====================
  const eventStmt = db.prepare(`
    INSERT OR IGNORE INTO events (title, description, event_date, event_time, location, category)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  const events = [
    ['Scholarship Admission Exam - March 14, 2026', 'Entrance exam for undergraduate admission with scholarship. Apply at apply.usek.edu.lb. Deadline for scholarship applications: April 29, 2026. Contact: admissions@usek.edu.lb or +961 9 600 050.', '2026-03-14', '09:00', 'USEK Main Campus, Kaslik', 'Academic'],
    ['Scholarship Admission Exam - March 28, 2026', 'Second scholarship entrance exam date for Fall 2026-2027 admission.', '2026-03-28', '09:00', 'USEK Main Campus, Kaslik', 'Academic'],
    ['Scholarship Admission Exam - April 18, 2026', 'Third scholarship entrance exam date for Fall 2026-2027 admission.', '2026-04-18', '09:00', 'USEK Main Campus, Kaslik', 'Academic'],
    ['Scholarship Admission Exam - April 25, 2026', 'Fourth scholarship entrance exam date. Scholarship application deadline: April 29, 2026.', '2026-04-25', '09:00', 'USEK Main Campus, Kaslik', 'Academic'],
    ['Scholarship Application Deadline - April 29, 2026', 'Last day to apply for undergraduate admission with scholarship for Fall 2026-2027.', '2026-04-29', '17:00', 'Admissions Office, USEK', 'Academic'],
    ['Scholarship Admission Exam - May 9, 2026', 'Fifth and final scholarship entrance exam date.', '2026-05-09', '09:00', 'USEK Main Campus, Kaslik', 'Academic'],
    ['Doctoral Comps Exam I - April 29, 2026', 'First Comprehensive Exam for Doctoral Studies Fall 2026-2027. Application deadline: March 13, 2026. Contact: codoc@usek.edu.lb.', '2026-04-29', '09:00', 'USEK Main Campus, Kaslik', 'Academic'],
    ['ArchiDialogues III: Breaking the Lines', 'Architecture event organized by the School of Architecture and Design.', '2026-04-30', '10:00', 'School of Architecture and Design, USEK', 'Academic'],
    ['Regular Admission Exam - May 22, 2026', 'Entrance exam for regular undergraduate admission (all programs except Engineering).', '2026-05-22', '09:00', 'USEK Main Campus, Kaslik', 'Academic'],
    ['Graduate Programs Entrance Exam - June 2, 2026', 'Entrance exam for all Graduate programs. Results release: July 28, 2026.', '2026-06-02', '09:00', 'USEK Main Campus, Kaslik', 'Academic'],
    ['Engineering Entrance Exam - June 4, 2026', 'Competitive entrance exam for Engineering programs (regular admission). Application deadline: July 6, 2026.', '2026-06-04', '09:00', 'School of Engineering, USEK', 'Academic'],
    ['Regular Admission Exam - June 11, 2026', 'Regular admission entrance exam for all programs except Engineering.', '2026-06-11', '09:00', 'USEK Main Campus, Kaslik', 'Academic'],
    ['Regular Admission Exam - June 18, 2026', 'Regular admission entrance exam for all programs except Engineering.', '2026-06-18', '09:00', 'USEK Main Campus, Kaslik', 'Academic'],
    ['File Transfer Deadline - June 30, 2026', 'Last day for admission by file transfer from another university. Max 49% of credits transferable.', '2026-06-30', '17:00', 'Admissions Office, USEK', 'Academic'],
    ['Regular Admission Exam - July 2, 2026', 'Regular admission entrance exam for all programs except Engineering.', '2026-07-02', '09:00', 'USEK Main Campus, Kaslik', 'Academic'],
    ['Engineering Application Deadline - July 6, 2026', 'Last day to apply for Engineering programs regular admission.', '2026-07-06', '17:00', 'Admissions Office, USEK', 'Academic'],
    ['Doctoral Comps Exam II - July 8, 2026', 'Second Comprehensive Exam for Doctoral Studies. Application deadline: June 5, 2026. Contact: codoc@usek.edu.lb.', '2026-07-08', '09:00', 'USEK Main Campus, Kaslik', 'Academic'],
    ['Engineering Entrance Exam - July 14, 2026', 'Second engineering entrance exam date for regular admission.', '2026-07-14', '09:00', 'School of Engineering, USEK', 'Academic'],
    ['Online Application Closes - July 15, 2026', 'Deactivation of online application for undergraduate and graduate programs. Apply at apply.usek.edu.lb before this date.', '2026-07-15', '23:59', 'Online - apply.usek.edu.lb', 'Academic'],
    ['Regular Admission Exam - July 22, 2026', 'Final regular admission entrance exam date for all programs except Engineering.', '2026-07-22', '09:00', 'USEK Main Campus, Kaslik', 'Academic'],
    ['Graduate Exam - July 23, 2026', 'Second graduate programs entrance exam date. Results release: July 28, 2026.', '2026-07-23', '09:00', 'USEK Main Campus, Kaslik', 'Academic'],
    ['Graduate Results Release - July 28, 2026', 'Results released for both Graduate Programs entrance exams (June 2 and July 23).', '2026-07-28', '09:00', 'Online - MyUSEK Portal', 'Academic'],
    ['1st International Conference on AI and Humanity (ICAIH 2026)', 'First International Conference on Artificial Intelligence and Humanity hosted by USEK. Open to students, faculty, and researchers worldwide.', '2026-11-19', '09:00', 'USEK Main Campus, Kaslik', 'Academic'],
    ['2nd Day - ICAIH 2026', 'Second day of the International Conference on Artificial Intelligence and Humanity.', '2026-11-20', '09:00', 'USEK Main Campus, Kaslik', 'Academic'],
  ];

  events.forEach(e => eventStmt.run(...e));
  console.log('✓ Inserted events');

  // ==================== FAQS ====================
  const faqStmt = db.prepare(`
    INSERT OR IGNORE INTO faqs (question, answer, category)
    VALUES (?, ?, ?)
  `);

  const faqs = [
    // Admissions
    ['How do I apply to USEK?', 'Submit your online application at apply.usek.edu.lb and attach the required documents. Contact the Admissions Office at admissions@usek.edu.lb or call +961 9 600 050 (Mon-Fri 8am-4pm). WhatsApp for new students: +961 81 124 984. WhatsApp for application follow-up: +961 71 061 647.', 'Admissions'],
    ['What are the admission types at USEK?', 'Three types: (a) Freshman - for students with 12 years schooling without Baccalaureate. Requires permit of study and minimum SAT 1000. (b) Sophomore - for Lebanese Baccalaureate holders or equivalent. (c) Transfer - maximum 49% of credits transferable from another university. Only TS degree considered if average 12+.', 'Admissions'],
    ['What documents are needed to apply to USEK?', 'Required: (1) Copy of national ID or passport, (2) Certified transcripts for last 3 high school years, (3) Lebanese Baccalaureate certificate or equivalent certified by Lebanese Ministry of Education, (4) Completed online application at apply.usek.edu.lb. For study materials contact: admissions@usek.edu.lb.', 'Admissions'],
    ['What are the admission dates for Fall 2026-2027?', 'Scholarship exams: March 14, 28, April 18, 25, May 9 (deadline: April 29). Regular admission (non-Engineering): May 22, June 11, 18, July 2, 22 (closes: July 15). Engineering: June 4, July 14 (deadline: July 6). Graduate programs: June 2, July 23 (results: July 28). File transfer deadline: June 30. Doctoral Comps: April 29 and July 8.', 'Admissions'],
    ['Can I apply for two majors at USEK at the same time?', 'You can only activate one program through Admissions. As an active USEK student, you can later submit a double major request at the Registrar Office (registrar@usek.edu.lb) within Academic Calendar deadlines.', 'Admissions'],
    ['Are USEK degrees recognized?', 'Yes. USEK degrees are officially authenticated by the Lebanese state. USEK follows the American credit system with international accreditations. Your USEK degree allows you to apply to master programs in other national and international universities.', 'Admissions'],
    ['Can I defer my admission after being accepted?', 'Acceptance is valid for two consecutive semesters only. You can postpone to the next consecutive semester without reapplying. If you miss both Fall and Spring semesters, you must submit a new application.', 'Admissions'],
    ['Can I take USEK entrance exams online?', 'No. Entrance exams are held only on campus, not online. You can reschedule to another available date. Contact admissions@usek.edu.lb to reschedule.', 'Admissions'],
    ['What exam exemptions are available at USEK?', 'English Proficiency exemptions: SAT ≥550/800, TOEFL IBT ≥80/120, IELTS ≥6/9, Duolingo ≥120. French Remedial exemptions: DELF B2 or TCF B2, or average ≥10/20 in French (Grades 10-11). Program-specific exemptions: Engineering SAT ≥1250 (Math ≥650), Business SAT ≥1100, Architecture SAT ≥1200 (Math ≥650), Sciences SAT ≥1100.', 'Admissions'],
    ['What is the Freshman program at USEK?', 'For students completing 12 years of schooling without a Lebanese Baccalaureate. Requires: permit of study from Lebanese Ministry of Education, school diploma, minimum SAT 1000. Students who fail official exams are NOT eligible. Once completed, students apply as Sophomore.', 'Admissions'],
    ['What is the admissions procedure for a transfer request?', 'Submit online application at apply.usek.edu.lb with required documents. USEK will study your file to determine transferability. Maximum 49% of credits can be transferred. Details cannot be provided in advance as they depend on the file study decision.', 'Admissions'],
    ['Can I reactivate my file at USEK?', 'If you activated but did not register for courses: email admissions@usek.edu.lb. If you registered for courses: submit a Readmission request to the Registrar Office within Academic Calendar deadlines.', 'Admissions'],

    // Scholarships
    ['What scholarships does USEK offer?', 'USEK offers: (1) Excellence Scholarships based on Grade 10-11 averages (20%-60% off tuition). (2) Upgraded Scholarships based on official exam results, Grade 12 ranking, or SAT scores. (3) Need-based Financial Aid through the Financial Aid Office. Scholarships apply only to Fall Semester admission after graduating. Contact: supportcenter@usek.edu.lb.', 'Scholarships'],
    ['How do USEK excellence scholarships work?', 'Based on Grade 10-11 averages (no ranking required): Average ≥14/20 = 20% off tuition. Average ≥15/20 = 30% off. Average ≥16/20 = 40% off. Average ≥17/20 = 60% off. For Engineering/Architecture: minimum ≥15/20 required. Excludes registration fees ($500) and NSSF fees. For British curriculum: based on IGCSE grades. For IB: 32-33 pts=20%, 34-35=30%, 36-37=40%, 38-39=60%, 40+=100%.', 'Scholarships'],
    ['Can I get a 100% scholarship at USEK?', 'Yes, in two cases: (1) Rank 1st in Grade 12 class = 100% scholarship for the entire program (excluding registration fees and NSSF). (2) IB students with 40+ points = 100% tuition for one academic year. Both require applying during Early Admission period (February-April). Contact: supportcenter@usek.edu.lb.', 'Scholarships'],
    ['How can I upgrade my USEK scholarship?', 'Three upgrade paths: (a) Lebanese/French Baccalaureate average ≥17/20 = upgrade to 75%, must apply during Early Admission. (b) Rank 1st in Grade 12 = upgrade to 100% for entire program. (c) SAT ≥1350 = additional 10% added to existing scholarship (Early Admission only).', 'Scholarships'],
    ['Do SAT scores give scholarships at USEK?', 'SAT scores can exempt you from entrance exams but do not directly grant scholarships. However, SAT ≥1350 adds an extra 10% to an existing excellence scholarship if you applied during Early Admission (February-April). SAT exemption thresholds: Engineering ≥1250 (Math ≥650), Business ≥1100, Architecture ≥1200 (Math ≥650), Sciences ≥1100 (Math ≥550).', 'Scholarships'],
    ['Are scholarships available for Spring Semester?', 'No. Scholarships at USEK are only valid if you apply directly for the Fall Semester after graduating from school. There are no admission scholarships for the Spring Semester.', 'Scholarships'],
    ['How do I apply for financial aid at USEK?', 'Students facing financial difficulties can apply through the Financial Aid Office. Complete and submit the financial aid application before the scheduled deadline on the Academic Calendar. Contact: supportcenter@usek.edu.lb. Financial aid is provided as tuition discounts based on demonstrated financial need.', 'Financial Aid'],

    // Fees
    ['What are the tuition fees at USEK?', 'Fees per credit (USD): Computer Science/IT: $350. Engineering (most programs): $406. Medicine: $442. Business Administration: $350. Architecture: $340. Law: $233. Political Sciences/Humanities: $220. Interior Design/Cinema: $320. Nutrition: $305. Food Engineering: $305. Agricultural Engineering: $233. Additional: Registration $200/semester, Operational $300/semester (Fall/Spring), NSSF $94/year. 85% must be paid in fresh USD.', 'Fees'],
    ['How do I pay tuition fees at USEK?', 'Fees paid in 4 installments per semester (Fall/Spring) or 2 installments for Summer Session. First payment: $1,000 (includes $200 registration fee), paid in fresh USD. 85% of total tuition must be settled in fresh USD. Late payments incur financial penalties. No refunds except in case of deregistration. Check Academic Calendar for payment deadlines at usek.edu.lb/en/calendar.', 'Fees'],
    ['What are the registration and operational fees at USEK?', 'Registration fee: $200 per semester (Fall, Spring, Summer) - paid in cash USD, non-refundable. Operational fee: $300 per semester (Fall and Spring only) - included in first payment. NSSF: $94 per academic year (persons over 30 are exempt). Students already affiliated with NSSF or equivalent must submit official paper to NSSF Delegate Office.', 'Fees'],
    ['What is the cost per credit for Computer Science at USEK?', 'Computer Science and IT courses at the Faculty of Arts and Sciences cost $350 per credit. Note: the credit cost depends on which faculty OFFERS the course, not which faculty you are enrolled in. For example, a CS student pays $137/credit for language remedial courses offered by the Language Center.', 'Fees'],
    ['What is the cost per credit for Engineering at USEK?', 'Most Engineering programs (Biomedical, Chemical, Civil, Electrical, Computer, Telecommunications, Mechanical): $406 per credit. Agricultural Engineering: $233 per credit. Food Engineering: $305 per credit. Plus registration ($200/semester) and operational fees ($300/semester).', 'Fees'],
    ['What is the cost per credit for Medicine at USEK?', 'Medicine (Doctor of Medicine program) costs $442 per credit, the highest rate at USEK. Nursing Sciences: $220 per credit. Fundamental Health Sciences: follows faculty rates. For full fee schedule visit usek.edu.lb/en/university-fees/undergraduate-studies-1.', 'Fees'],

    // Academic
    ['What is the academic calendar at USEK?', 'USEK follows a semester system: Fall Semester (September-January) and Spring Semester (February-June), plus an optional Summer Session. Full Academic Calendar available at usek.edu.lb/en/calendar.', 'Academic'],
    ['How do I register for courses at USEK?', 'Course registration is done through MyUSEK portal at myusek.usek.edu.lb during registration periods announced by the Registrar Office. Orientation is mandatory. If unable to attend orientation, contact Student Affairs Office at sao@usek.edu.lb.', 'Academic'],
    ['What is the grading system at USEK?', 'USEK uses the American GPA system on a 4.0 scale: A=4.0, B+=3.5, B=3.0, C+=2.5, C=2.0, D=1.0, F=0.0. A minimum GPA of 2.0 is required to remain in good academic standing.', 'Academic'],
    ['What language are courses taught in at USEK?', 'Language of instruction varies by program: Engineering and Computer Science: English. Law, Medicine, Architecture, Music, Arts programs: French. International Relations, some Business: English. Arabic Language programs: Arabic. Some programs are hybrid (mix of English and French). English-educated students may still need French remedial courses for hybrid programs.', 'Academic'],
    ['How does the hybrid education system work at USEK?', 'USEK follows the American credit system. Hybrid programs offer some courses in French and others in English, depending on the program and semester. English-educated students can apply for hybrid programs but may need to validate French remedial courses since some courses may be offered solely in French.', 'Academic'],
    ['How do I get my official transcripts from USEK?', 'Request official transcripts at the Registrar Office in person or by emailing registrar@usek.edu.lb. The Registrar Office handles all records from registration to graduation: ID cards, transcripts, and certificates.', 'Academic'],
    ['What programs does USEK offer in Computer Science?', 'The Department of Computer Science and IT (Faculty of Arts and Sciences - School of Computer Science) offers: Bachelor of Science in Computer Science, Bachelor of Science in Information Technology, Minor in Web and Mobile Programming, and Master of Science in Computer Science. Taught in English. Credit cost: $350/credit. The School of Engineering also offers Bachelor and Master in Computer Engineering ($406/credit).', 'Academic'],
    ['What programs does USEK offer in Engineering?', 'The School of Engineering offers Bachelor + Master programs in: Computer Engineering, Electrical and Electronics Engineering, Telecommunications Engineering, Civil Engineering, Mechanical Engineering, Chemical Engineering, Petroleum Engineering, Biomedical Engineering, Agricultural Engineering, and Food Engineering. All 3-year Bachelor + 2-year Master. Credit cost: $406 for most, $233 for Agricultural, $305 for Food Engineering.', 'Academic'],
    ['What programs does USEK offer in Business?', 'The Business School (founded 1966) offers: BBA with emphases in Audit, Finance (CFA Path), Business Computing, Management and Entrepreneurship, Marketing, Transport and Logistics; BBA in International Hospitality and Tourism Management; MBA (multiple tracks: Audit, Finance, Marketing, Management and International Affairs, HR, Financial Engineering); and PhD in Business. Partner schools: Excelia, HEC Montréal, Panthéon Assas Paris II.', 'Academic'],
    ['What programs does USEK offer in Law?', 'The School of Law and Political Sciences offers: Law Degree (4 years, French), Bachelor in International Relations (English), multiple Masters (Private Law, Public Law, Business Law with Univ. of Poitiers, International Law with Indiana Univ.-Purdue, International Contracts with Univ. of Montpellier, Criminology, Diplomacy, Middle Eastern Studies, Political Sciences), and PhD in Law.', 'Academic'],
    ['What programs does USEK offer in Medicine?', 'The School of Medicine and Medical Sciences offers: Doctor of Medicine (MD, 7 years, clinical training at Notre Dame de Secours hospital in Jbeil), Bachelor in Fundamental Health Sciences (3 years), and over 20 Diplomas of Specialized Studies (Cardiology, Neurology, Surgery, Pediatrics, Radiology, Orthopedics, Psychiatry, etc.). Medical building is in Hboub, Jbeil.', 'Academic'],
    ['Does USEK offer online programs or certificates?', 'USEK has expanded online and hybrid learning in Business, Engineering, and Health Sciences. For online certificates and professional development, contact the USEK Continuing Learning Center (UCLC) at uclc@usek.edu.lb or visit usek.edu.lb/uclc. UCLC offers courses like Budgeting, Cost Control, and other professional programs.', 'Academic'],

    // Student Services
    ['What student support offices does USEK have?', 'USEK has 8 accredited Student Support Offices (first university in Lebanon to receive this accreditation in 2015, renewed 2018, 2021, 2024): (1) Admissions Office, (2) Career Center, (3) Counseling and Accessibility Office (CAO), (4) Financial Aid Office, (5) IT User Support (EITS), (6) Registrar Office, (7) Student Affairs Office (SAO), (8) University Chaplain Office.', 'Student Services'],
    ['What does the USEK Career Center offer?', 'The Career Center provides: career exploration guidance, CV reviews, mock interviews, internship placement assistance, job search support, and annual Job Fair ("If Opportunity Didn\'t Knock: Visit the USEK Job Fair"). Collaborates with National Career Development Association and National Association of Colleges and Employers. Contact: careers@usek.edu.lb. Located in Student Center.', 'Student Services'],
    ['What is the Counseling and Accessibility Office (CAO) at USEK?', 'The CAO provides psychological counseling, mental health support, and accessibility accommodations for students. It fosters a welcoming, inclusive environment and sets standards for diversity in student care. Contact: cao@usek.edu.lb. Located in Student Center.', 'Student Services'],
    ['Does USEK have on-campus housing?', 'USEK does not have on-campus student housing. The Student Affairs Office (SAO) can provide information about nearby housing options in the Kaslik and Jounieh area. Contact: sao@usek.edu.lb.', 'Student Services'],
    ['How do I access IT support at USEK?', 'IT User Support (part of Enterprise IT Services - EITS) provides phone, walk-in, and support ticket services. For MyUSEK portal issues or technical help: helpdesk@usek.edu.lb. Located in Technology Building, Mon-Fri 8am-6pm.', 'Student Services'],
    ['What student clubs and activities are available at USEK?', 'USEK has over 30 student clubs including: Academic chapters (IEEE for Computer/Electrical Engineering, ASCE for Civil Engineering, ASME for Mechanical Engineering, AICHE for Chemical Engineering), the USEK Model United Nations Chapter (UMC), cultural clubs, sports teams, and community service organizations. Contact Student Affairs Office at sao@usek.edu.lb for the full list.', 'Student Life'],
    ['What is the MyUSEK student portal?', 'MyUSEK is the official USEK student portal at myusek.usek.edu.lb. Use it for course registration, checking grades, accessing the Academic Calendar, and university announcements. Login with your USEK student credentials. For access issues: helpdesk@usek.edu.lb.', 'Student Services'],
    ['What is the USEK Continuing Learning Center (UCLC)?', 'UCLC offers online certificates and professional development courses for lifelong learners and working professionals. Courses include Budgeting and Cost Control for Businesses, and other professional programs. Contact: uclc@usek.edu.lb or visit usek.edu.lb/uclc.', 'Academic'],

    // General / About USEK
    ['Where is USEK located?', 'Holy Spirit University of Kaslik (USEK) is located in Kaslik, Jounieh, Lebanon, approximately 15 km north of Beirut along the coastal highway. The 12-acre campus overlooks the Mediterranean Sea and Mount Lebanon. Medical School: François Bassil Medical Building in Hboub, Jbeil (24.5 km north of Kaslik). Nursing Institute: Jbeil (Byblos). Main phone: +961 9 600 000.', 'General'],
    ['What is USEK\'s ranking?', 'USEK is ranked #771-780 in QS World University Rankings 2026. Ranked 2nd best university in Lebanon by SCImago in 2021. Ranked 1st Green University in Lebanon for multiple consecutive years (3rd in Arab World, 117th worldwide by UI GreenMetric). USEK has over 250 international partnerships worldwide and is a member of ~150 international associations.', 'General'],
    ['Who is the president of USEK?', 'The current President (Rector) of USEK is Fr. Prof. Joseph Moukarzel, inaugurated on October 15, 2025.', 'General'],
    ['What is USEK\'s history?', 'USEK was founded in 1938 by the Lebanese Maronite Order (OLM) as the first university established by Lebanese citizens. Formally recognized under the Higher Education Law of 1962. A private, non-profit Catholic university with over 8,000 students across 9 schools and faculties, 207+ programs. First university in Lebanon to be established by Lebanese citizens.', 'General'],
    ['Does USEK have regional campuses?', 'Yes. USEK has 3 Regional University Centers (RUCs): (1) RUC Chekka - 65 km north of Beirut, offers Business and Law programs. (2) RUC Rmeich - 115 km south of Beirut, offers Business programs. (3) RUC Zahle - 55 km east of Beirut, offers Business, Engineering, Arts, Law, Architecture, Agriculture, and Sciences programs.', 'General'],
    ['How many programs does USEK offer?', 'USEK offers over 207 undergraduate, graduate, and doctoral programs across 9 schools and faculties. These cover Engineering, Business, Law, Medicine, Arts and Sciences, Architecture and Design, Music and Performing Arts, Theology, and Nursing Sciences.', 'General'],
    ['Is USEK accredited?', 'Yes. USEK degrees are officially recognized by the Lebanese state. The School of Architecture holds NAAB International Certification. USEK was the first university in Lebanon to receive matrix accreditation for its Student Support Offices in 2015 (renewed 2018, 2021, 2024). USEK has multiple international academic partnerships and accreditations across its schools.', 'General'],
  ];

  faqs.forEach(f => faqStmt.run(...f));
  console.log('✓ Inserted FAQs');

  console.log('\n✅ USEK database seeded successfully!');
  console.log('📊 Summary:');
  console.log('   - 9 Schools/Faculties');
  console.log('   - 36 Departments');
  console.log('   - 95+ Programs across all schools');
  console.log('   - 19 CS Courses with prerequisites');
  console.log('   - 25 Contacts including all offices and RUCs');
  console.log('   - 24 Events with real 2026 admission dates');
  console.log('   - 52 FAQs covering admissions, scholarships, fees, academics, services');
  process.exit(0);
} catch (error) {
  console.error('❌ Error seeding database:', error.message);
  process.exit(1);
}