// Semua teks isi ada di sini, diambil dari CV dan sertifikat.
export const person = {
  first: 'Zefania', middle: 'Sinaringtyas', last: 'Widuri',
  role: 'Industrial chemical engineering graduate',
  place: 'Pati, Indonesia',
  email: 'zefaniawiduri@gmail.com',
  phone: '+62 821 3735 5424',
  whatsapp: 'https://wa.me/6282137355424',
  linkedin: 'https://www.linkedin.com/in/zefania-sinaringtyas-widuri-1b3689249',
  cv: './CV-Zefania-Sinaringtyas-Widuri.pdf',
}

export const education = {
  school: 'Diponegoro University', city: 'Semarang',
  degree: 'Applied Industrial Chemical Engineering Technology',
  when: 'August 2022 – July 2026', gpa: 3.73, scale: 4, honour: 'Cum laude',
  coursework: ['Chemical industry process', 'Separation processes', 'Mass and energy balance', 'Occupational health and safety', 'Petrochemical', 'Water and wastewater treatment'],
}

export const internship = {
  title: 'Production and process engineer, student intern',
  company: 'PT Lotte Chemical Titan Nusantara', city: 'Cilegon', when: 'September – October 2025',
  points: [
    ['Read the process live', 'Monitored production and operational deviations through the Distributed Control System to keep the process stable and safety-compliant.'],
    ['Traced a heat exchanger problem', 'Analysed historical log data and ran process simulations, then wrote troubleshooting recommendations to improve equipment performance.'],
    ['Followed mass and energy', 'Studied operating parameters across petrochemical units, including mass balance and energy efficiency.'],
  ],
}

export const thesis = {
  title: 'Preliminary design of a phenylacetic acid plant', when: 'January – July 2026',
  full: 'Preliminary Design of a Phenylacetic Acid Plant via Benzyl Cyanide Hydrolysis Using Sulfuric Acid in a Capacity of 16,000 Metric Tons per Year',
  capacity: '16,000', unit: 'metric tons per year',
  scope: ['Mass and energy balances', 'Equipment design', 'Process flow diagram', 'P&ID', 'Economic evaluation'],
}

export const rice = {
  title: 'Analog rice from local flour', when: 'December 2025',
  flours: ['Cassava', 'Corn', 'Tempeh'],
  tests: ['Moisture', 'Ash', 'Protein', 'Fat', 'Carbohydrate'],
  text: 'Formulated a rice alternative from local raw materials, then tested its proximate composition in the lab to check quality and nutrition.',
  paper: 'Proximate Composition and Nutritional Characteristics of Analog Rice Produced from Cassava Flour, Corn Flour, and Tempeh Flour',
  status: 'Accepted for presentation and publication in an international proceeding, 2026',
}

// Sertifikat penulis untuk paper di atas.
export const publication = {
  name: 'ICIMICE 2025, author', by: 'Universitas Wahid Hasyim', file: 'publikasi-icimice',
  event: 'International Conference on Informatics, Mechanical, Industrial, and Chemical Engineering (ICIMICE)',
  where: 'Universitas Wahid Hasyim, Semarang', when: '10 December 2025',
  coauthors: ['Heny Kusumayanti', 'Mohamad Rasyid Bahaudin', 'Earlene Dascha Faustina', 'Lu’luil Maknun'],
}

export const awards = [
  { place: '3rd place', cat: 'Implementative Idea category', event: 'Sustainable Innovations Essay Competition (SINEC)', when: 'August 2025',
    idea: 'Bioavtur from nyamplung fruit', text: 'A concept for renewable, sustainable aviation fuel made from Calophyllum inophyllum.' },
  { place: 'Finalist', cat: 'Abstract selection, international essay competition', event: 'Explosion of Chemical Engineering Study Activities', when: 'May 2025',
    idea: 'Biopellets from water hyacinth', text: 'Optimizing renewable energy from water hyacinth through corncob-enriched biopellets for Indonesia’s industrial clean energy.' },
]

// file: nama gambar di public/sertifikat (tanpa .webp). Kosongkan kalau belum ada.
export const certs = [
  { name: 'ISO internal auditor', about: 'ISO 9001, ISO 14001 and ISO 45001', by: 'PT Wealthindo Putrapramesti Perkasa', when: 'January 2026', file: 'iso-auditor' },
  { name: 'ISO implementation', about: 'ISO 9001, ISO 14001 and ISO 45001', by: 'PT Wealthindo Putrapramesti Perkasa', when: 'January 2026', file: 'iso-implementation' },
  { name: 'HIRADC', about: 'Hazard identification, risk assessment and determining controls', by: 'PT Wealthindo Putrapramesti Perkasa', when: 'January 2026', file: 'hiradc' },
  { name: 'JSA', about: 'Job safety analysis', by: 'PT Wealthindo Putrapramesti Perkasa', when: 'January 2026', file: 'jsa' },
  { name: 'Wastewater treatment', about: 'Pengolahan limbah cair (IPAL)', by: 'PT Wealthindo Putrapramesti Perkasa', when: 'January 2026', file: 'ipal' },
  { name: 'Hazardous waste management', about: 'Pengelolaan limbah B3', by: 'PT Wealthindo Putrapramesti Perkasa', when: 'January 2026', file: 'b3' },
  { name: 'Biodiesel production', about: 'National competency certificate', by: 'Badan Nasional Sertifikasi Profesi (BNSP)' },
  { name: 'Process engineering simulation', about: 'Fundamentals to practical application and analysis', by: 'Skill Engineer ID' },
  { name: 'HYSYS', about: 'Process simulation software', by: 'Himpunan Mahasiswa Teknologi Rekayasa Kimia Industri' },
]

export const skills = {
  technical: ['Process monitoring', 'Material and energy balance', 'Process simulation', 'Data analysis', 'Quality control sampling'],
  tools: ['HYSYS', 'UniSim', 'MATLAB', 'Visio', 'Excel', 'Word', 'PowerPoint', 'Google Workspace'],
  people: ['Public speaking', 'Teamwork', 'Critical thinking', 'Creative leadership', 'Problem solving', 'Active listening', 'Adaptability'],
  languages: [['Indonesian', 'native'], ['English', 'proficient'], ['Javanese', '']],
}
