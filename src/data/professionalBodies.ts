import published from './professionalBodiesContent.json';

const chapterMetadata = [
  ['ieee', 'IEEE', 'IEEE Student Branch', 'Engineering and technology', 'club_ieee.jpg', 'IEEE'],
  ['ieee-ias', 'IEEE-IAS', 'IEEE Industry Applications Society', 'Industrial applications', 'industry_collaborations_hero.jpg', 'IEEE'],
  ['ieee-pels', 'IEEE-PELS', 'IEEE Power Electronics Society', 'Power electronics', 'tata_iiic_lab.jpg', 'IEEE'],
  ['ieee-wie', 'IEEE-WiE', 'IEEE Women in Engineering', 'Women in engineering', 'club_ieee.jpg', 'IEEE'],
  ['csi', 'CSI', 'Computer Society of India', 'Computing and software', 'club_coding.jpg', ''],
  ['iste', 'ISTE', 'Indian Society for Technical Education', 'Technical education', 'campus_students_banner.jpg', ''],
  ['iei-ce', 'IE(1)-CE', 'IEI · Civil Engineering', 'Civil engineering', 'jyothi_campus_hero.jpg', 'IEI'],
  ['iei-cse', 'IE(1)-CSE', 'IEI · Computer Science & Engineering', 'Computer science and engineering', 'computer_center_hero.jpg', 'IEI'],
  ['iei-ece', 'IE(1)-ECE', 'IEI · Electronics & Communication Engineering', 'Electronics and communication', 'tata_iiic_lab.jpg', 'IEI'],
  ['iei-eee', 'IE(1)-EEE', 'IEI · Electrical & Electronics Engineering', 'Electrical and electronics engineering', 'tata_iiic_lab.jpg', 'IEI'],
  ['iei-me', 'IE(1)-ME', 'IEI · Mechanical Engineering', 'Mechanical engineering', 'tata_iiic_lab.jpg', 'IEI'],
  ['ici', 'ICI', 'Indian Concrete Institute', 'Concrete technology', 'jyothi_campus_hero.jpg', ''],
  ['iete', 'IETE', 'Institution of Electronics and Telecommunication Engineers', 'Electronics and telecommunications', 'tata_iiic_lab.jpg', ''],
  ['sae-india', 'SAE-INDIA', 'SAEINDIA Collegiate Club', 'Vehicle engineering', 'club_racing.jpg', ''],
  ['ipa-ce', 'IPA-CE', 'Indian Plumbing Association', 'Plumbing engineering', 'jyothi_campus_hero.jpg', ''],
];

export const professionalChapters = chapterMetadata.map(([slug, label, title, discipline, image, family], index) => ({
  ...published[index],
  slug,
  page: 'professional-' + slug,
  label,
  title,
  discipline,
  image: '/assets/' + image,
  family,
}));

export const professionalFamilies = [
  { label: 'IEEE', page: 'professional-ieee', desc: 'Student branch, IAS, PELS and Women in Engineering' },
  { label: 'CSI', page: 'professional-csi', desc: 'Computer Society of India' },
  { label: 'ISTE', page: 'professional-iste', desc: 'Indian Society for Technical Education' },
  { label: 'IEI', page: 'professional-iei', desc: 'Institution of Engineers (India) student chapters' },
  { label: 'ICI', page: 'professional-ici', desc: 'Indian Concrete Institute' },
  { label: 'IETE', page: 'professional-iete', desc: 'Electronics and telecommunications' },
  { label: 'SAE-INDIA', page: 'professional-sae-india', desc: 'Vehicle engineering' },
  { label: 'IPA-CE', page: 'professional-ipa-ce', desc: 'Indian Plumbing Association' },
];
