export const LINKS = {
  github: 'https://github.com/mr-Sanjay-Kumar',
  linkedin: 'https://www.linkedin.com/in/sanjay-kumar-soundarajan-546815331?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  leetcode: 'https://leetcode.com/u/Sanjaykumar_16/',
  codechef: 'https://www.codechef.com/users/kpr24cs185', // TODO: replace with your profile URL
  email: 'sanjaykumarsk162007@gmail.com',   // TODO
  phone: '+91 6382098212',          // TODO
  resume: '/resume.pdf',             // put your PDF in /public
}
export const projects = [
  { title: '3rd Vision – Assistive Voice Stick', icon: 'eye', desc: 'Smart walking stick for visually impaired users with obstacle detection, AI voice alerts in Tamil and English, and safe navigation.', tech: ['Arduino','IoT','AI','GPS','Ultrasonic Sensors','Bluetooth'], github: LINKS_GH('') },
  { title: 'ChargeSure – Check Before You Charge', icon: 'bolt', desc: 'EV charging station search with live status (Available, Occupied, Out of Service), waiting time, comments and an admin dashboard.', tech: ['HTML5','CSS3','JavaScript','Bootstrap 5','PHP','MySQL','XAMPP'], github: LINKS_GH('ChargeSure') },
  { title: 'Self-Evolving Food Waste Prediction', icon: 'chart', desc: 'Collects daily food waste data, retrains the model automatically and forecasts 7 days ahead with an analytics dashboard.', tech: ['Python','FastAPI','TensorFlow','Tailwind CSS'], github: LINKS_GH('AIML-mini-project') },
  { title: 'Vintage Bike AI Chatbot', icon: 'bot', desc: 'NLP chatbot answering questions about vintage two-stroke bikes: specifications, technical details and history.', tech: ['Python','AI/ML','NLP','HTML','CSS','JavaScript'], github: LINKS_GH('Vintage-bike-ai-chatbot') },
]
function LINKS_GH(r){ return 'https://github.com/mr-Sanjay-Kumar' + (r ? '/' + r : '') }
export const skills = {
  Languages: ['Java','Python','C++','JavaScript'], Frontend: ['HTML5','CSS3'], Backend: ['PHP'],
  Database: ['MongoDB','MySQL'], Tools: ['GitHub','VS Code'], 'Core Concepts': ['DSA','OOP','DBMS','REST APIs'],
}
export const achievements = [
  { t: 'Third Prize – PALS Innowah, IIT Madras', d: 'Hackathon project recognition.' },
  { t: 'Best Student Volunteer Award – YRC', d: 'Republic Day 2026, at my institution.' },
]
export const education = [
  { t: 'KPR Institute of Engineering and Technology', d: 'B.E Computer Science and Engineering', s: 'CGPA: 8.52' },
  { t: 'M.S.P Solai Nadar Memorial Higher Secondary School', d: 'Class XII', s: '90.6%' },
  { t: 'M.S.P Solai Nadar Memorial Higher Secondary School', d: 'Class X', s: '81.6%' },
]
