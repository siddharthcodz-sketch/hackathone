/**
 * ChronicleMap – Heritage Sites Data
 * Structured by era: Ancient, Medieval, Colonial
 * Real images from Wikimedia Commons (CC licensed)
 */

const HERITAGE_PLACES = [
  // ========== ANCIENT (Pre-500 CE) ==========
  {
    id: '1',
    name: 'Ajanta Caves',
    lat: 20.5519,
    lng: 75.7001,
    year: '2nd BCE – 480 CE',
    era: 'ancient',
    desc: 'A UNESCO World Heritage Site, the Ajanta Caves are 30 rock-cut Buddhist cave monuments dating from the 2nd century BCE to about 480 CE. The caves include paintings and rock-cut sculptures described as among the finest surviving examples of ancient Indian art.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Ajanta_Caves-Aurangabad-Maharashtra-1.jpg/800px-Ajanta_Caves-Aurangabad-Maharashtra-1.jpg',
    verified: true
  },
  {
    id: '2',
    name: 'Ellora Caves',
    lat: 20.0264,
    lng: 75.1792,
    year: '600–1000 CE',
    era: 'medieval',
    desc: 'One of the largest rock-cut monastery-temple cave complexes in the world, featuring Hindu, Buddhist and Jain monuments. The famous Kailasa Temple, carved from a single rock, is a marvel of ancient Indian architecture.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Ellora_Caves%2C_India%2C_Kailasanatha_Temple_2.jpg/800px-Ellora_Caves%2C_India%2C_Kailasanatha_Temple_2.jpg',
    verified: true
  },
  {
    id: '3',
    name: 'Konark Sun Temple',
    lat: 19.8876,
    lng: 86.0945,
    year: '1250 CE',
    era: 'medieval',
    desc: 'A 13th-century temple dedicated to the Sun God. Shaped like a giant chariot with elaborately carved stone wheels, pillars and walls. A UNESCO World Heritage Site representing the pinnacle of Odisha architecture.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/KONARK_Sun_Temple.jpg/800px-KONARK_Sun_Temple.jpg',
    verified: true
  },
  {
    id: '4',
    name: 'Sanchi Stupa',
    lat: 23.4810,
    lng: 77.7396,
    year: '3rd BCE',
    era: 'ancient',
    desc: 'India\'s oldest stone structure, built by Emperor Ashoka. The Great Stupa is a Buddhist monument with ornate gateways (toranas) depicting the life of Buddha. UNESCO World Heritage Site.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/The_Great_Stupa_at_Sanchi.jpg/800px-The_Great_Stupa_at_Sanchi.jpg',
    verified: true
  },
  {
    id: '5',
    name: 'Khajuraho Temples',
    lat: 24.8542,
    lng: 79.9228,
    year: '950–1050 CE',
    era: 'medieval',
    desc: 'A group of Hindu and Jain temples famous for their nagara-style architecture and elaborate sculptures. The erotic art has made them globally renowned. UNESCO World Heritage Site.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Kandariya_Mahadeo_Temple.jpg/800px-Kandariya_Mahadeo_Temple.jpg',
    verified: true
  },
  // ========== MEDIEVAL (500–1700 CE) ==========
  {
    id: '6',
    name: 'Qutub Minar',
    lat: 28.5244,
    lng: 77.1855,
    year: 1193,
    era: 'medieval',
    desc: 'The tallest brick minaret in the world at 73 metres. Built by Qutb-ud-din Aibak, founder of the Delhi Sultanate. The adjoining Quwwat-ul-Islam Mosque is one of the earliest surviving mosques in India.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Qutb_Minar_tower.jpg/800px-Qutb_Minar_tower.jpg',
    verified: true
  },
  {
    id: '7',
    name: 'Taj Mahal',
    lat: 27.1751,
    lng: 78.0421,
    year: 1653,
    era: 'medieval',
    desc: 'An ivory-white marble mausoleum on the bank of the Yamuna in Agra. Built by Mughal Emperor Shah Jahan in memory of his wife Mumtaz Mahal. One of the Seven Wonders of the World and UNESCO Heritage Site.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Taj_Mahal.jpg/800px-Taj_Mahal.jpg',
    verified: true
  },
  {
    id: '8',
    name: 'Red Fort (Delhi)',
    lat: 28.6562,
    lng: 77.2410,
    year: 1648,
    era: 'medieval',
    desc: 'The main residence of the Mughal emperors for nearly 200 years. Built by Shah Jahan, this red sandstone fort is a symbol of Indian sovereignty. UNESCO World Heritage Site.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Red_Fort_in_Delhi_03-2016_img1.jpg/800px-Red_Fort_in_Delhi_03-2016_img1.jpg',
    verified: true
  },
  {
    id: '9',
    name: 'Hampi',
    lat: 15.3350,
    lng: 76.4600,
    year: '14th–16th CE',
    era: 'medieval',
    desc: 'The ruins of Vijayanagara, once the world\'s second-largest medieval-era city. Spread across 4,100 hectares with temples, markets and royal pavilions. UNESCO World Heritage Site.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Hampi_virupaksha_temple.jpg/800px-Hampi_virupaksha_temple.jpg',
    verified: true
  },
  {
    id: '10',
    name: 'Meenakshi Temple',
    lat: 9.9191,
    lng: 78.1194,
    year: '1623–1655',
    era: 'medieval',
    desc: 'A historic Hindu temple in Madurai dedicated to Meenakshi and Sundareswarar. Famous for its 14 gopurams (tower gateways) covered in thousands of colourful sculptures.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Meenakshi_Temple_Gopuram.jpg/800px-Meenakshi_Temple_Gopuram.jpg',
    verified: true
  },
  {
    id: '11',
    name: 'Fatehpur Sikri',
    lat: 27.0945,
    lng: 77.6670,
    year: 1571,
    era: 'medieval',
    desc: 'A fortified city built by Emperor Akbar, serving as the Mughal capital for 14 years. Contains the Buland Darwaza, one of the largest gateways in the world. UNESCO World Heritage Site.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Buland_Darwaza_-_Fatehpur_Sikri%2C_India.jpg/800px-Buland_Darwaza_-_Fatehpur_Sikri%2C_India.jpg',
    verified: true
  },
  {
    id: '12',
    name: 'Golconda Fort',
    lat: 17.3833,
    lng: 78.4011,
    year: '12th–16th CE',
    era: 'medieval',
    desc: 'A fortified citadel and former capital of the Qutb Shahi dynasty. Famous for its acoustic design—a hand clap at the entrance can be heard at the highest point.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Golconda_Fort_Complex.jpg/800px-Golconda_Fort_Complex.jpg',
    verified: true
  },
  // ========== COLONIAL (1700–1950) ==========
  {
    id: '13',
    name: 'Victoria Memorial',
    lat: 22.5448,
    lng: 88.3426,
    year: 1921,
    era: 'colonial',
    desc: 'A large marble building in Kolkata dedicated to Queen Victoria. Built during the British Raj, it houses a museum of Indian colonial history. Indo-Saracenic revival style.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Victoria_Memorial_situated_in_Kolkata.jpg/800px-Victoria_Memorial_situated_in_Kolkata.jpg',
    verified: true
  },
  {
    id: '14',
    name: 'Gateway of India',
    lat: 18.9220,
    lng: 72.8347,
    year: 1924,
    era: 'colonial',
    desc: 'An arch monument built to commemorate the visit of King George V and Queen Mary to Mumbai. The first structure visitors saw when arriving by sea. Indo-Saracenic style.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Gateway_of_India_Mumbai.jpg/800px-Gateway_of_India_Mumbai.jpg',
    verified: true
  },
  {
    id: '15',
    name: 'India Gate',
    lat: 28.6129,
    lng: 77.2295,
    year: 1931,
    era: 'colonial',
    desc: 'A war memorial dedicated to 82,000 soldiers of the British Indian Army who died in the First World War. Designed by Edwin Lutyens, inspired by the Arc de Triomphe.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/India_Gate_in_New_Delhi.jpg/800px-India_Gate_in_New_Delhi.jpg',
    verified: true
  }
];
