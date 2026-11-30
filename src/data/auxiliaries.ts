import { BookOpen, Briefcase, Building2, Code2, FlaskConical, GraduationCap, Laptop, Megaphone, Trophy, Users } from 'lucide-react';
import sourceData from './auxiliarySourceData.json';

const department = 'https://www.jecc.ac.in/Department';
const legacy = (page: string) => department + '/AuxiliariesController/' + page;
const handbook = 'https://www.jecc.ac.in/documents/Hand%20Book%20-%202023-24.pdf';
const profile = (id: string) => department + '/CoursesController/staffProfile/' + id;
const staffImage = (name: string) => department + '/admin/uploads/staff_photo/' + name;
const img = (name: string) => department + '/img/' + name;

interface AuxiliaryLink { label: string; href: string }
interface AuxiliarySection {
  title: string;
  text?: string;
  items?: string[];
  links?: AuxiliaryLink[];
  table?: { columns: string[]; rows: string[][] };
}
interface AuxiliaryEntry {
  page: string;
  label: string;
  desc: string;
  Icon: typeof BookOpen;
  source: string;
  image?: string;
  photo?: { src: string; label: string };
  sections?: AuxiliarySection[];
  team?: { name: string; role?: string; image?: string; href?: string }[];
  projectTeam?: AuxiliaryEntry['team'];
  gallery?: { label: string; href: string; image: string }[];
  achievements?: AuxiliaryEntry['gallery'];
}

const sportsLabels = ['Cricket', 'Volleyball', 'Kabaddi', 'Football', 'Basketball', 'APJAKTU Intercollegiate Athletics 2022–23', 'Women’s Badminton', 'Men’s Badminton'];

export const auxiliaries: AuxiliaryEntry[] = [
  { page: 'aux-central-library', label: 'Central Library', desc: 'Collections, services and visitor information', Icon: BookOpen, source: legacy('centralLibrary') },
  {
    page: 'aux-office', label: 'Office', desc: 'General administration, accounts and student requests', Icon: Building2, source: legacy('officeView'),
    image: '/assets/jyothi_campus_hero.jpg',
    photo: { src: sourceData.officePhoto, label: 'Administrative Office' },
    sections: [
      { title: 'General Administration', text: 'The college office handles establishment matters, student requests and university correspondence. Students can submit written requests using the relevant college forms.' },
      { title: 'Accounts', text: 'Contact the Accounts section for help with college fees and related payments.' },
      { title: 'Contact the college office', links: [{ label: 'Call 04884 259000', href: 'tel:+914884259000' }, { label: 'Email info@jecc.ac.in', href: 'mailto:info@jecc.ac.in' }, { label: 'College handbook', href: handbook }] },
    ],
    team: sourceData.officeTeam,
    projectTeam: sourceData.projectOfficeTeam,
  },
  {
    page: 'aux-computer-center', label: 'Computer Center', desc: 'Campus connectivity, technical support and computer labs', Icon: Laptop, source: legacy('computerCenter'),
    image: '/assets/computer_center_hero.jpg',
    sections: [
      { title: 'Facilities and connectivity', text: 'The Computer Center supports campus computers, printers, scanners, projectors and networking. Its published facilities include about 210 desktops, 500 Mbps combined leased-line connectivity and a 20 Mbps NMEICT connection. Campus and hostel Wi-Fi is available to staff and students.' },
      { title: 'Hours and technical support', items: ['Computer lab browsing: weekdays, 9 a.m.–7:30 p.m.', 'Computer Center working hours: working days, 9 a.m.–4 p.m.; weekends by request.'], links: [{ label: 'Email technical support', href: 'mailto:cc@jecc.ac.in' }] },
      { title: 'Authentication and Wi-Fi', text: 'The college uses firewall-based authentication for network access. Campus and hostel Wi-Fi is available to students and staff around the clock.' },
      { title: 'Training and online examinations', text: 'Networked Linux and Windows workstations support practical training, short courses, workshops, placement assessments and online examinations. The college lists GATE, CAT, CUET, KMAT and KEAM among the examinations it has hosted.' },
      { title: 'Computer Center administration', text: 'Established in 2002, the center is governed by an internal committee. Computer Center and CSE staff manage its day-to-day operations and scheduled maintenance.' },
      { title: 'Quick overview', items: ['Asianet leased line: 350 Mbps', 'BSNL leased line: 150 Mbps', 'NMEICT connection: 20 Mbps', 'Published campus and hostel Wi-Fi speed: 150 Mbps', 'Online examination and training centre: 210 desktops'] },
      { title: 'Servers', table: { columns: ['System', 'Published specification', 'Use'], rows: [
        ['Main server', 'HP ProLiant DL380 Gen9, Intel Xeon, 64 GB RAM, 7,168 GB storage', 'Authentication, shared storage and network monitoring'],
        ['NPTEL server', 'Intel Core i3, 4 GB RAM, 500 GB internal and 9 TB external storage', 'Course videos and reference material'],
        ['Tally server', 'HP Compaq DX2480, Core 2 Duo E8400, 4 GB RAM, 500 GB storage', 'Accounting software'],
      ] } },
      { title: 'Software inventory', table: { columns: ['Software', 'Edition', 'Published licence term'], rows: [
        ['Microsoft Desktop', 'Education', '1 year'], ['Windows Server', 'Standard Core', '1 year'],
        ['AutoCAD', '2023 Educational', '3 years'], ['SolidWorks', 'Education Network', '1 year'], ['STAAD', 'Bentley academic bundle', '1 year'],
      ] } },
      { title: 'Campus network', text: 'A fibre backbone connects the campus buildings.', table: { columns: ['Equipment', 'Model or vendor', 'Quantity'], rows: [
        ['Gateway', 'Sophos XGS3100', '1'], ['Access points', 'Sophos, Aruba and TP-Link', '42'],
        ['Core switches', 'HP 1820-24G J9980A', '3'], ['Edge switches', 'D-Link DGS1024D', '70'],
      ] } },
    ],
    team: [
      { name: 'Fr. Sijo Cheruvathur', role: 'System Administrator', href: profile('369/2'), image: staffImage('JEC676.jpg') },
      { name: 'Mr. Vishnu E. G.', role: 'Technical Assistant', href: profile('354/13'), image: staffImage('JEC624.jpg') },
      { name: 'Mr. Aloshius Ligin Jose', role: 'Network Supporter and Assistant PRO', href: profile('374/13'), image: staffImage('JEC675.jpg') },
      { name: 'Mr. Hemanth E. H.', role: 'Junior Technical Assistant', href: profile('425/13'), image: staffImage('HEMANTH.jpg') },
      { name: 'Mr. Ignatious P. V.', role: 'Junior Technical Assistant', href: profile('426/13'), image: staffImage('CC_Ignatious_PV.jpg') },
    ],
  },
  {
    page: 'aux-physical-education', label: 'Physical Education', desc: 'Sports facilities, student teams and competition', Icon: Trophy, source: legacy('physical_education'),
    image: '/assets/sports_turf.jpg',
    photo: { src: sourceData.sportPhotos[0], label: 'Physical Education at Jyothi' },
    sections: [
      { title: 'Facilities and training', text: 'Students can train in basketball, cricket, football and handball, play table tennis, badminton and chess, and use the gymnasium. The department has supported college sport since 2002.' },
      { title: 'Competitions', text: 'The department organises intramural tournaments, the annual sports meet and intercollegiate events. Students are encouraged to compete at university and district levels and in PECSAGA competitions.' },
    ],
    gallery: sportsLabels.map((label, index) => ({ label, href: sourceData.sportPhotos[index + 1], image: sourceData.sportPhotos[index + 1] })),
    achievements: sourceData.sportPhotos.slice(9).map((image, index) => ({
      label: ['Sports achievement poster 1', 'Sports achievement poster 2', 'Sports achievement poster 3', 'Dalia P. Johnson', 'Al Amthan', 'Sports event photo', 'December 2023 congratulations', 'APJAKTU E-Zone basketball', 'December 2023 congratulations poster', 'Relay', 'Table tennis', 'Intercollegiate athletics photo', 'Sports achievement photo', 'Sneha', 'Sarga'][index],
      href: image,
      image,
    })),
  },
  {
    page: 'aux-syllabus-curriculum', label: 'Syllabus & Curriculum', desc: 'Undergraduate and postgraduate programme listings', Icon: GraduationCap, source: legacy('syllabus_and_curriculum'),
    image: '/assets/autonomous_campus_hero.jpg',
    sections: [
      { title: 'B.Tech', items: ['Artificial Intelligence & Data Science', 'Civil Engineering', 'Computer Science & Engineering', 'Electrical & Electronics Engineering', 'Electronics & Communication Engineering', 'Mechanical Engineering', 'Mechatronics Engineering', 'Robotics and Automation'] },
      { title: 'M.Tech', items: ['Communication Engineering & Signal Processing', 'Computer Science & Engineering', 'Industrial Automation & Robotics', 'Power Electronics', 'Transportation Engineering'] },
      { title: 'Curriculum and regulations', text: 'Check the syllabus for your programme and admission scheme with the college before using it for course planning.', links: [{ label: 'College handbook', href: handbook }] },
    ],
  },
  {
    page: 'aux-virtual-labs', label: 'Virtual Labs', desc: 'Remote experiments in science and engineering', Icon: FlaskConical, source: legacy('virtualLabs'),
    image: '/assets/language_lab_hero.jpg',
    photo: { src: img('VLAB-%20Logo%20-%20New.jpg'), label: 'Virtual Labs initiative' },
    sections: [
      { title: 'Explore online experiments', text: 'Virtual Labs offer interactive simulations for undergraduate and postgraduate students and research scholars. Browse by discipline, choose an experiment and follow its published instructions.', links: [{ label: 'Browse the Virtual Labs portal', href: 'https://new.vlab.co.in/' }] },
      { title: 'Salient features', items: ['Run simulations based on mathematical models.', 'Work with measurements previously collected in a physical lab.', 'Trigger experiments remotely and view results through a computer interface.', 'Use audio and video demonstrations where available.'] },
      { title: 'Objectives', items: ['Expand access to science and engineering labs for students and researchers.', 'Build practical understanding through remote experiments.', 'Support learning through web resources, lectures, demonstrations and self-assessment.', 'Share specialised equipment across institutions.'] },
      { title: 'Broad areas of Virtual Labs', items: ['Electronics & Communications', 'Computer Science & Engineering', 'Electrical Engineering', 'Mechanical Engineering', 'Chemical Engineering', 'Biotechnology and Biomedical Engineering', 'Civil Engineering', 'Physical Sciences', 'Chemical Sciences'] },
      { title: 'Virtual Labs at Jyothi', items: ['National coordinator: IIT Delhi', 'Participating institute: NITK Surathkal', 'Nodal centre: Jyothi Engineering College', 'Nodal coordinator: Mr. Christy V. Vazhappilly, Mechanical Engineering'], links: [{ label: 'NITK Virtual Labs', href: 'https://www.vlab.co.in/participating-institute-nitk-surathkal' }, { label: 'Read the college quality report', href: 'https://www.jecc.ac.in/documents/iqac/AQAR_2022-2023.pdf' }] },
      { title: 'Department-level coordinators', items: ['Ms. Divya Konikkara — Artificial Intelligence and Data Science', 'Ms. Jisha Akkara — Civil Engineering', 'Mr. Aneesh Chandran — Computer Science & Engineering', 'Ms. Drisya M. K. — Electronics & Communication Engineering', 'Mr. Akhil A. Balakrishnan — Electrical & Electronics Engineering', 'Mr. Sukesh O. P. — Mechanical Engineering', 'Mr. Jinesh K. J. — Mechatronics', 'Ms. Athira P. Preman — Robotics and Automation'] },
    ],
  },
  {
    page: 'aux-public-relations', label: 'Public Relations', desc: 'College communications and general enquiries', Icon: Megaphone, source: legacy('publicRelation'),
    image: '/assets/campus_students_banner.jpg',
    sections: [
      { title: 'Public Relations responsibilities', items: ['Maintain the college’s reputation and relationships with stakeholders.', 'Coordinate internal communications.', 'Promote college programmes and services.'] },
      { title: 'Activities', items: ['News reporting', 'Event coverage and live streaming', 'Poster and brochure design', 'Event documentation', 'Social media communications'] },
      { title: 'Media and general enquiries', text: 'Use the college’s general contact channels to reach the appropriate office for media, events and institutional enquiries.', links: [{ label: 'Email info@jecc.ac.in', href: 'mailto:info@jecc.ac.in' }, { label: 'Call 04884 259000', href: 'tel:+914884259000' }] },
    ],
    team: sourceData.publicRelationsTeam,
  },
  {
    page: 'aux-careers', label: 'Careers', desc: 'Faculty and non-teaching applications', Icon: Briefcase, source: legacy('careers'),
    photo: { src: img('Notificationjob-website.jpg'), label: 'Recruitment notice from the college website' },
    sections: [
      { title: 'Application forms', links: [{ label: 'Faculty application form (DOCX)', href: department + '/img/Application_for_Faculty_Position.docx' }, { label: 'Non-teaching application form (DOCX)', href: department + '/img/Application_for_NonTeaching.docx' }] },
      { title: 'How to apply', text: 'Complete the relevant form and send it to HR. Use “Vacancy in the Dept of (department name)” as the subject. The college contacts eligible candidates when a suitable vacancy is available.', links: [{ label: 'Email hrd@jecc.ac.in', href: 'mailto:hrd@jecc.ac.in' }] },
    ],
  },
  {
    page: 'aux-pta', label: 'PTA', desc: 'Parent Teacher Association and executive committee', Icon: Users, source: legacy('pta'),
    photo: { src: img('PTA%20EXECUTIVE%20COMMITTEE%202024-25.JPG'), label: 'PTA Executive Committee 2024–25' },
    sections: [
      { title: 'Parent Teacher Association', text: 'The PTA connects parents, teachers and the college. It shares feedback on student welfare, supports academic and extracurricular activities, and encourages collaboration between families and faculty.' },
      { title: 'Activities and contributions', items: ['Organised class PTA meetings.', 'Supported student technical and cultural activities and industrial visits.', 'Contributed a college bus and jointly sponsored the English Language Lab.'] },
    ],
    team: sourceData.pta,
  },
  {
    page: 'aux-jcs', label: 'JCS', desc: 'Jyothi Consultancy Services and software development', Icon: Code2, source: legacy('jcs'),
    image: '/assets/industry_collaborations_hero.jpg',
    sections: [
      { title: 'Software consultancy', text: 'Jyothi Consultancy Services develops custom software and automates workflows for college departments. It also works with organisations and startups on mobile, cloud and enterprise applications.' },
      { title: 'Technical expertise and student learning', text: 'JCS works across full-stack development, analytics, system maintenance, AI and IoT. Students can gain practical experience through projects, workshops, and training.' },
    ],
    team: [
      { name: 'Fr. Anson Neelamkavil', role: 'JCS In-charge', image: img('anson.jpg') },
      { name: 'Fr. Debin Olakkengil', role: 'Assistant In-charge', image: img('debin.jpg') },
      { name: 'Hima P Pradeep', role: 'Software Developer', image: img('hima.jpg') },
      { name: 'Deepthi Mohan', role: 'Software Developer', image: img('deepthi.jpg') },
      { name: 'Pravitha C P', role: 'Software Developer', image: img('pravitha.jpg') },
      { name: 'Merin J Dominic', role: 'Software Developer', image: img('merin.jpg') },
      { name: 'Sandra P. S', role: 'Junior Software Developer', image: img('sandra.jpg') },
      { name: 'Jeswin John', role: 'Junior Software Developer', image: img('Jeswin.jpg') },
      { name: 'Anjiya P. J', role: 'Intern', image: img('ANJIYA1.jpg') },
    ],
  },
];
