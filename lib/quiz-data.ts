export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  category: string;
  duration: number; // in minutes
  questions: QuizQuestion[];
  icon: string;
}

export const quizzes: Quiz[] = [
  {
    id: 'mahabharata-basics',
    title: 'Mahabharata Basics',
    description: 'Test your knowledge of the great epic Mahabharata',
    category: 'Epics',
    duration: 10,
    icon: '🏹',
    questions: [
      {
        id: 'mb-1',
        question: 'Who wrote the Mahabharata?',
        options: ['Valmiki', 'Ved Vyasa', 'Tulsidas', 'Kalidasa'],
        correctAnswer: 1,
        explanation: 'Ved Vyasa composed the Mahabharata. He is also known as Krishna Dvaipayana and is considered the compiler of the Vedas.',
        difficulty: 'easy'
      },
      {
        id: 'mb-2',
        question: 'How many Parvas (books) are there in the Mahabharata?',
        options: ['12', '18', '24', '7'],
        correctAnswer: 1,
        explanation: 'The Mahabharata consists of 18 Parvas or books, each dealing with different aspects of the epic narrative.',
        difficulty: 'medium'
      },
      {
        id: 'mb-3',
        question: 'Who was the eldest among the Pandavas?',
        options: ['Arjuna', 'Bhima', 'Yudhishthira', 'Nakula'],
        correctAnswer: 2,
        explanation: 'Yudhishthira, also known as Dharmaraja, was the eldest of the five Pandava brothers and became the king of Hastinapura.',
        difficulty: 'easy'
      },
      {
        id: 'mb-4',
        question: 'What was the name of the kingdom over which the Pandavas and Kauravas fought?',
        options: ['Magadha', 'Hastinapura', 'Gandhara', 'Mathura'],
        correctAnswer: 1,
        explanation: 'Hastinapura was the ancestral kingdom of the Kuru dynasty, over which the great war was fought.',
        difficulty: 'easy'
      },
      {
        id: 'mb-5',
        question: 'Who was the charioteer of Arjuna during the Kurukshetra war?',
        options: ['Shalya', 'Krishna', 'Karna', 'Drona'],
        correctAnswer: 1,
        explanation: 'Lord Krishna served as Arjuna\'s charioteer and guide, delivering the Bhagavad Gita on the battlefield.',
        difficulty: 'easy'
      },
      {
        id: 'mb-6',
        question: 'How many days did the Kurukshetra war last?',
        options: ['14 days', '18 days', '21 days', '12 days'],
        correctAnswer: 1,
        explanation: 'The great war of Kurukshetra lasted for 18 days, during which most warriors on both sides perished.',
        difficulty: 'medium'
      },
      {
        id: 'mb-7',
        question: 'Who was Karna\'s biological mother?',
        options: ['Gandhari', 'Kunti', 'Madri', 'Satyavati'],
        correctAnswer: 1,
        explanation: 'Karna was born to Kunti before her marriage to Pandu. She invoked the Sun god and later had to abandon Karna.',
        difficulty: 'medium'
      },
      {
        id: 'mb-8',
        question: 'What weapon did Arjuna obtain from Lord Shiva?',
        options: ['Brahmastra', 'Pashupatastra', 'Narayanastra', 'Vajra'],
        correctAnswer: 1,
        explanation: 'Arjuna obtained the Pashupatastra from Lord Shiva after impressing him with his penance and combat skills.',
        difficulty: 'hard'
      },
      {
        id: 'mb-9',
        question: 'Who killed Dronacharya in the war?',
        options: ['Arjuna', 'Bhima', 'Dhrishtadyumna', 'Satyaki'],
        correctAnswer: 2,
        explanation: 'Dhrishtadyumna, brother of Draupadi, was born specifically to kill Drona and fulfilled this purpose in the war.',
        difficulty: 'hard'
      },
      {
        id: 'mb-10',
        question: 'What was the name of Bhima\'s mace?',
        options: ['Kaumodaki', 'Gada', 'Vajra', 'No specific name'],
        correctAnswer: 3,
        explanation: 'Unlike some weapons in the epic, Bhima\'s mace did not have a specific name, though he was the most skilled mace fighter.',
        difficulty: 'hard'
      }
    ]
  },
  {
    id: 'ramayana-basics',
    title: 'Ramayana Essentials',
    description: 'Explore your understanding of the Ramayana',
    category: 'Epics',
    duration: 10,
    icon: '🏰',
    questions: [
      {
        id: 'rm-1',
        question: 'Who wrote the original Ramayana in Sanskrit?',
        options: ['Ved Vyasa', 'Valmiki', 'Tulsidas', 'Kamban'],
        correctAnswer: 1,
        explanation: 'Maharishi Valmiki wrote the original Ramayana in Sanskrit. He is known as the Adi Kavi (first poet).',
        difficulty: 'easy'
      },
      {
        id: 'rm-2',
        question: 'How many Kandas (books) are there in Valmiki\'s Ramayana?',
        options: ['5', '6', '7', '8'],
        correctAnswer: 2,
        explanation: 'Valmiki\'s Ramayana has 7 Kandas: Bala, Ayodhya, Aranya, Kishkindha, Sundara, Yuddha, and Uttara Kanda.',
        difficulty: 'medium'
      },
      {
        id: 'rm-3',
        question: 'What was the name of the bow that Lord Rama broke to win Sita\'s hand?',
        options: ['Gandiva', 'Pinaka', 'Sharanga', 'Kodanda'],
        correctAnswer: 1,
        explanation: 'The Pinaka was Lord Shiva\'s bow that Rama broke during the Swayamvara, proving his strength to marry Sita.',
        difficulty: 'medium'
      },
      {
        id: 'rm-4',
        question: 'Who was the king of Lanka before Ravana?',
        options: ['Vibhishana', 'Kubera', 'Mahabali', 'Hiranyakashipu'],
        correctAnswer: 1,
        explanation: 'Kubera, the god of wealth and Ravana\'s half-brother, ruled Lanka before Ravana forcefully took it from him.',
        difficulty: 'hard'
      },
      {
        id: 'rm-5',
        question: 'What is the name of Hanuman\'s mother?',
        options: ['Anjana', 'Tara', 'Mandodari', 'Sulochana'],
        correctAnswer: 0,
        explanation: 'Anjana was a beautiful apsara cursed to be born as a vanara. She became the mother of Hanuman.',
        difficulty: 'medium'
      },
      {
        id: 'rm-6',
        question: 'How many years did Lord Rama spend in exile?',
        options: ['12 years', '13 years', '14 years', '15 years'],
        correctAnswer: 2,
        explanation: 'Lord Rama was exiled for 14 years due to the boon Queen Kaikeyi demanded from King Dasharatha.',
        difficulty: 'easy'
      },
      {
        id: 'rm-7',
        question: 'Who was the commander of Rama\'s army?',
        options: ['Hanuman', 'Sugriva', 'Angada', 'Nila'],
        correctAnswer: 2,
        explanation: 'Angada, son of Vali and crown prince of Kishkindha, served as the commander of Rama\'s vanara army.',
        difficulty: 'hard'
      },
      {
        id: 'rm-8',
        question: 'What was the name of the demon who took the form of a golden deer?',
        options: ['Subahu', 'Maricha', 'Khara', 'Dushana'],
        correctAnswer: 1,
        explanation: 'Maricha transformed into a golden deer to lure Rama away from Sita, enabling Ravana to kidnap her.',
        difficulty: 'medium'
      },
      {
        id: 'rm-9',
        question: 'Who built the bridge (Rama Setu) to Lanka?',
        options: ['Hanuman alone', 'Nala and Nila', 'All vanaras', 'Sugriva'],
        correctAnswer: 1,
        explanation: 'Nala and Nila, blessed with the ability to make stones float, led the construction of the bridge to Lanka.',
        difficulty: 'medium'
      },
      {
        id: 'rm-10',
        question: 'What celestial weapon did Rama use to kill Ravana?',
        options: ['Brahmastra', 'Pashupatastra', 'Brahmanda Astra', 'Agneyastra'],
        correctAnswer: 0,
        explanation: 'Rama used the Brahmastra, given by Sage Agastya, to finally slay the mighty demon king Ravana.',
        difficulty: 'hard'
      }
    ]
  },
  {
    id: 'vedas-upanishads',
    title: 'Vedas & Upanishads',
    description: 'Test your knowledge of ancient scriptures',
    category: 'Scriptures',
    duration: 12,
    icon: '📜',
    questions: [
      {
        id: 'vu-1',
        question: 'How many Vedas are there?',
        options: ['3', '4', '5', '6'],
        correctAnswer: 1,
        explanation: 'There are four Vedas: Rigveda, Samaveda, Yajurveda, and Atharvaveda.',
        difficulty: 'easy'
      },
      {
        id: 'vu-2',
        question: 'Which Veda is considered the oldest?',
        options: ['Samaveda', 'Yajurveda', 'Rigveda', 'Atharvaveda'],
        correctAnswer: 2,
        explanation: 'The Rigveda is the oldest of the four Vedas, composed around 1500-1200 BCE.',
        difficulty: 'easy'
      },
      {
        id: 'vu-3',
        question: 'How many principal Upanishads are there?',
        options: ['10', '12', '13', '108'],
        correctAnswer: 2,
        explanation: 'There are 13 principal Upanishads (Mukhya Upanishads) commented upon by Adi Shankaracharya.',
        difficulty: 'medium'
      },
      {
        id: 'vu-4',
        question: 'What does the word "Upanishad" mean?',
        options: ['Sacred knowledge', 'Sitting near the teacher', 'Divine hymns', 'Ritual practice'],
        correctAnswer: 1,
        explanation: 'Upanishad means "sitting near" - referring to students sitting near their guru to receive spiritual knowledge.',
        difficulty: 'medium'
      },
      {
        id: 'vu-5',
        question: 'Which Upanishad contains the famous "Tat Tvam Asi" (That Thou Art)?',
        options: ['Isha Upanishad', 'Chandogya Upanishad', 'Brihadaranyaka Upanishad', 'Mundaka Upanishad'],
        correctAnswer: 1,
        explanation: 'The Chandogya Upanishad contains "Tat Tvam Asi," one of the four Mahavakyas (great sayings).',
        difficulty: 'hard'
      },
      {
        id: 'vu-6',
        question: 'The Gayatri Mantra is found in which Veda?',
        options: ['Samaveda', 'Rigveda', 'Yajurveda', 'Atharvaveda'],
        correctAnswer: 1,
        explanation: 'The Gayatri Mantra is found in the Rigveda (3.62.10) and is considered one of the most sacred mantras.',
        difficulty: 'medium'
      },
      {
        id: 'vu-7',
        question: 'Which Veda is primarily associated with music and melodies?',
        options: ['Rigveda', 'Samaveda', 'Yajurveda', 'Atharvaveda'],
        correctAnswer: 1,
        explanation: 'The Samaveda is the Veda of melodies and chants, forming the basis of Indian classical music.',
        difficulty: 'medium'
      },
      {
        id: 'vu-8',
        question: 'The concept of "Brahman" is primarily discussed in which texts?',
        options: ['Brahmanas', 'Aranyakas', 'Upanishads', 'Samhitas'],
        correctAnswer: 2,
        explanation: 'The Upanishads extensively discuss Brahman - the ultimate reality and cosmic principle.',
        difficulty: 'medium'
      },
      {
        id: 'vu-9',
        question: 'Which Upanishad begins with "Om Poornamadah Poornamidam"?',
        options: ['Kena Upanishad', 'Isha Upanishad', 'Katha Upanishad', 'Prashna Upanishad'],
        correctAnswer: 1,
        explanation: 'The Isha Upanishad begins with this famous peace invocation about wholeness and completeness.',
        difficulty: 'hard'
      },
      {
        id: 'vu-10',
        question: 'The Atharvaveda primarily deals with?',
        options: ['Rituals only', 'Music only', 'Daily life, medicine, and magic', 'Philosophy only'],
        correctAnswer: 2,
        explanation: 'The Atharvaveda contains hymns for daily life, healing, medicine, and practical knowledge.',
        difficulty: 'medium'
      }
    ]
  },
  {
    id: 'indian-philosophy',
    title: 'Six Schools of Philosophy',
    description: 'Explore the Shad Darshanas of Indian Philosophy',
    category: 'Philosophy',
    duration: 15,
    icon: '🧘',
    questions: [
      {
        id: 'ip-1',
        question: 'How many orthodox schools (Astika) of Indian philosophy are there?',
        options: ['4', '5', '6', '8'],
        correctAnswer: 2,
        explanation: 'There are six orthodox schools (Shad Darshanas): Nyaya, Vaisheshika, Samkhya, Yoga, Mimamsa, and Vedanta.',
        difficulty: 'easy'
      },
      {
        id: 'ip-2',
        question: 'Which school of philosophy was founded by Sage Kapila?',
        options: ['Nyaya', 'Yoga', 'Samkhya', 'Vedanta'],
        correctAnswer: 2,
        explanation: 'Samkhya was founded by Sage Kapila and is one of the oldest philosophical systems in India.',
        difficulty: 'medium'
      },
      {
        id: 'ip-3',
        question: 'The Yoga Sutras were compiled by?',
        options: ['Kapila', 'Patanjali', 'Gautama', 'Kanada'],
        correctAnswer: 1,
        explanation: 'Patanjali compiled the Yoga Sutras, systematizing the practice and philosophy of Yoga.',
        difficulty: 'easy'
      },
      {
        id: 'ip-4',
        question: 'Which school deals with logic and epistemology?',
        options: ['Samkhya', 'Nyaya', 'Mimamsa', 'Vaisheshika'],
        correctAnswer: 1,
        explanation: 'Nyaya, founded by Gautama, is primarily concerned with logic, reasoning, and valid means of knowledge.',
        difficulty: 'medium'
      },
      {
        id: 'ip-5',
        question: 'Vaisheshika philosophy is known for its theory of?',
        options: ['Consciousness', 'Atoms (Paramanu)', 'Karma', 'Maya'],
        correctAnswer: 1,
        explanation: 'Vaisheshika, founded by Kanada, propounds atomic theory, explaining the universe through paramanus (atoms).',
        difficulty: 'medium'
      },
      {
        id: 'ip-6',
        question: 'Which philosophy focuses on the interpretation of Vedic rituals?',
        options: ['Vedanta', 'Purva Mimamsa', 'Nyaya', 'Yoga'],
        correctAnswer: 1,
        explanation: 'Purva Mimamsa, founded by Jaimini, focuses on the correct interpretation and performance of Vedic rituals.',
        difficulty: 'medium'
      },
      {
        id: 'ip-7',
        question: 'Advaita Vedanta was propounded by?',
        options: ['Ramanuja', 'Madhva', 'Adi Shankaracharya', 'Vallabhacharya'],
        correctAnswer: 2,
        explanation: 'Adi Shankaracharya propounded Advaita (non-dualist) Vedanta, teaching that Brahman alone is real.',
        difficulty: 'easy'
      },
      {
        id: 'ip-8',
        question: 'What are the three heterodox (Nastika) schools?',
        options: ['Buddhism, Jainism, Ajivika', 'Buddhism, Jainism, Charvaka', 'Samkhya, Yoga, Nyaya', 'Vedanta, Mimamsa, Vaisheshika'],
        correctAnswer: 1,
        explanation: 'Buddhism, Jainism, and Charvaka (Lokayata) are the three main heterodox schools that reject Vedic authority.',
        difficulty: 'hard'
      },
      {
        id: 'ip-9',
        question: 'Vishishtadvaita Vedanta was taught by?',
        options: ['Shankaracharya', 'Ramanuja', 'Madhva', 'Nimbarka'],
        correctAnswer: 1,
        explanation: 'Ramanuja propounded Vishishtadvaita (qualified non-dualism), teaching that souls and matter are real but dependent on Brahman.',
        difficulty: 'medium'
      },
      {
        id: 'ip-10',
        question: 'The concept of Prakriti and Purusha is central to which philosophy?',
        options: ['Nyaya', 'Vedanta', 'Samkhya', 'Mimamsa'],
        correctAnswer: 2,
        explanation: 'Samkhya philosophy is built on the dualism of Prakriti (matter/nature) and Purusha (consciousness/self).',
        difficulty: 'medium'
      }
    ]
  },
  {
    id: 'indian-history',
    title: 'Ancient Indian History',
    description: 'Journey through the ages of Indian civilization',
    category: 'History',
    duration: 12,
    icon: '🏛️',
    questions: [
      {
        id: 'ih-1',
        question: 'The Indus Valley Civilization flourished around?',
        options: ['5000-4000 BCE', '3300-1300 BCE', '1500-500 BCE', '500 BCE - 500 CE'],
        correctAnswer: 1,
        explanation: 'The Indus Valley Civilization, also called Harappan Civilization, flourished from approximately 3300 to 1300 BCE.',
        difficulty: 'medium'
      },
      {
        id: 'ih-2',
        question: 'Which two major cities were part of the Indus Valley Civilization?',
        options: ['Pataliputra and Ujjain', 'Mohenjo-daro and Harappa', 'Taxila and Mathura', 'Varanasi and Prayag'],
        correctAnswer: 1,
        explanation: 'Mohenjo-daro and Harappa were the two largest and most significant cities of the Indus Valley Civilization.',
        difficulty: 'easy'
      },
      {
        id: 'ih-3',
        question: 'Who founded the Maurya Empire?',
        options: ['Ashoka', 'Bindusara', 'Chandragupta Maurya', 'Chanakya'],
        correctAnswer: 2,
        explanation: 'Chandragupta Maurya founded the Maurya Empire around 321 BCE with the guidance of Chanakya.',
        difficulty: 'easy'
      },
      {
        id: 'ih-4',
        question: 'The Gupta period is often called?',
        options: ['Iron Age', 'Golden Age of India', 'Dark Age', 'Medieval Period'],
        correctAnswer: 1,
        explanation: 'The Gupta period (320-550 CE) is called the Golden Age due to achievements in science, art, and literature.',
        difficulty: 'easy'
      },
      {
        id: 'ih-5',
        question: 'Who was the author of Arthashastra?',
        options: ['Megasthenes', 'Kautilya/Chanakya', 'Kalidasa', 'Aryabhata'],
        correctAnswer: 1,
        explanation: 'Kautilya, also known as Chanakya, authored the Arthashastra, an ancient treatise on statecraft and economics.',
        difficulty: 'medium'
      },
      {
        id: 'ih-6',
        question: 'Nalanda University was established during which dynasty?',
        options: ['Maurya', 'Gupta', 'Pala', 'Chola'],
        correctAnswer: 1,
        explanation: 'Nalanda University was established during the Gupta period and became a great center of Buddhist learning.',
        difficulty: 'medium'
      },
      {
        id: 'ih-7',
        question: 'The Chola dynasty was famous for their?',
        options: ['Land armies', 'Naval power', 'Mountain warfare', 'Desert tactics'],
        correctAnswer: 1,
        explanation: 'The Cholas built a powerful navy and had maritime trade connections extending to Southeast Asia.',
        difficulty: 'medium'
      },
      {
        id: 'ih-8',
        question: 'Who wrote Meghaduta?',
        options: ['Valmiki', 'Kalidasa', 'Bhasa', 'Bharavi'],
        correctAnswer: 1,
        explanation: 'Kalidasa, the great Sanskrit poet of the Gupta period, wrote Meghaduta (Cloud Messenger).',
        difficulty: 'medium'
      },
      {
        id: 'ih-9',
        question: 'The Iron Pillar of Delhi belongs to which period?',
        options: ['Maurya', 'Gupta', 'Mughal', 'British'],
        correctAnswer: 1,
        explanation: 'The Iron Pillar of Delhi was made during the Gupta period (4th-5th century CE) and demonstrates advanced metallurgy.',
        difficulty: 'hard'
      },
      {
        id: 'ih-10',
        question: 'Aryabhata made significant contributions to?',
        options: ['Medicine', 'Architecture', 'Mathematics and Astronomy', 'Music'],
        correctAnswer: 2,
        explanation: 'Aryabhata (476-550 CE) made groundbreaking contributions to mathematics and astronomy, including the concept of zero.',
        difficulty: 'easy'
      }
    ]
  },
  {
    id: 'puranas-mythology',
    title: 'Puranas & Mythology',
    description: 'Dive into the stories of the Puranas',
    category: 'Scriptures',
    duration: 12,
    icon: '📖',
    questions: [
      {
        id: 'pm-1',
        question: 'How many Mahapuranas are there?',
        options: ['12', '15', '18', '21'],
        correctAnswer: 2,
        explanation: 'There are 18 Mahapuranas (great Puranas), each associated with one of the Trimurti or their aspects.',
        difficulty: 'easy'
      },
      {
        id: 'pm-2',
        question: 'Which Purana is considered the largest?',
        options: ['Vishnu Purana', 'Skanda Purana', 'Bhagavata Purana', 'Shiva Purana'],
        correctAnswer: 1,
        explanation: 'The Skanda Purana is the largest of all Puranas with over 81,000 verses.',
        difficulty: 'medium'
      },
      {
        id: 'pm-3',
        question: 'The story of Lord Krishna\'s life is primarily found in?',
        options: ['Vishnu Purana', 'Bhagavata Purana', 'Brahma Purana', 'Garuda Purana'],
        correctAnswer: 1,
        explanation: 'The Bhagavata Purana (Srimad Bhagavatam) contains the most detailed account of Lord Krishna\'s life and teachings.',
        difficulty: 'easy'
      },
      {
        id: 'pm-4',
        question: 'Who is the preserver in the Hindu Trimurti?',
        options: ['Brahma', 'Vishnu', 'Shiva', 'Indra'],
        correctAnswer: 1,
        explanation: 'Vishnu is the preserver in the Trimurti, responsible for maintaining cosmic order and appearing as avatars.',
        difficulty: 'easy'
      },
      {
        id: 'pm-5',
        question: 'How many avatars of Vishnu are traditionally listed?',
        options: ['7', '9', '10', '12'],
        correctAnswer: 2,
        explanation: 'The Dashavatara lists 10 principal avatars of Vishnu, from Matsya to Kalki.',
        difficulty: 'easy'
      },
      {
        id: 'pm-6',
        question: 'Samudra Manthan (Churning of the Ocean) produced how many treasures?',
        options: ['9', '12', '14', '16'],
        correctAnswer: 2,
        explanation: 'The Samudra Manthan produced 14 treasures (ratnas), including Amrita, Lakshmi, and the Halahal poison.',
        difficulty: 'medium'
      },
      {
        id: 'pm-7',
        question: 'Who drank the Halahal poison during Samudra Manthan?',
        options: ['Vishnu', 'Brahma', 'Shiva', 'Indra'],
        correctAnswer: 2,
        explanation: 'Lord Shiva drank the Halahal poison to save the universe, which turned his throat blue (Neelakantha).',
        difficulty: 'easy'
      },
      {
        id: 'pm-8',
        question: 'Garuda is the vahana (vehicle) of which deity?',
        options: ['Brahma', 'Shiva', 'Vishnu', 'Kartikeya'],
        correctAnswer: 2,
        explanation: 'Garuda, the divine eagle, serves as the vahana of Lord Vishnu.',
        difficulty: 'easy'
      },
      {
        id: 'pm-9',
        question: 'The concept of Yugas (cosmic ages) is described in which texts?',
        options: ['Upanishads only', 'Vedas only', 'Puranas', 'Tantras only'],
        correctAnswer: 2,
        explanation: 'The Puranas describe the four Yugas: Satya, Treta, Dvapara, and Kali, forming a Mahayuga.',
        difficulty: 'medium'
      },
      {
        id: 'pm-10',
        question: 'Mount Meru is described in Puranas as?',
        options: ['Abode of demons', 'Center of all universes', 'Gateway to hell', 'Home of humans'],
        correctAnswer: 1,
        explanation: 'Mount Meru is described as the center of all physical, metaphysical, and spiritual universes in Puranic cosmology.',
        difficulty: 'medium'
      }
    ]
  },
  {
    id: 'sages-rishis',
    title: 'Sages & Rishis',
    description: 'Learn about the great sages of India',
    category: 'Sages',
    duration: 10,
    icon: '🕉️',
    questions: [
      {
        id: 'sr-1',
        question: 'Who are the Saptarishis (Seven Sages)?',
        options: [
          'Different in each Manvantara',
          'Always the same seven sages',
          'Only mentioned in Buddhism',
          'Fictional characters'
        ],
        correctAnswer: 0,
        explanation: 'The Saptarishis change with each Manvantara (cosmic cycle). The current ones include Vasishtha, Vishwamitra, and others.',
        difficulty: 'medium'
      },
      {
        id: 'sr-2',
        question: 'Sage Vishwamitra was originally a?',
        options: ['Brahmin', 'Kshatriya King', 'Vaishya', 'Born as Rishi'],
        correctAnswer: 1,
        explanation: 'Vishwamitra was originally King Kaushika who became a Brahmarishi through intense tapas.',
        difficulty: 'medium'
      },
      {
        id: 'sr-3',
        question: 'Who was the guru of both Rama and Krishna?',
        options: ['Vishwamitra', 'Vasishtha', 'Sandipani', 'None - they had different gurus'],
        correctAnswer: 3,
        explanation: 'Rama\'s guru was Vasishtha, while Krishna\'s guru was Sandipani Muni - they had different teachers.',
        difficulty: 'medium'
      },
      {
        id: 'sr-4',
        question: 'Sage Agastya is credited with?',
        options: ['Writing Ramayana', 'Crossing the Vindhyas and spreading Vedic culture to South India', 'Discovering zero', 'Building temples'],
        correctAnswer: 1,
        explanation: 'Sage Agastya crossed the Vindhya mountains and is credited with spreading Vedic knowledge to South India.',
        difficulty: 'medium'
      },
      {
        id: 'sr-5',
        question: 'Who composed the Brahma Sutras?',
        options: ['Brahma', 'Ved Vyasa', 'Adi Shankaracharya', 'Patanjali'],
        correctAnswer: 1,
        explanation: 'Ved Vyasa (Badarayana) composed the Brahma Sutras, which systematize Upanishadic teachings.',
        difficulty: 'hard'
      },
      {
        id: 'sr-6',
        question: 'Sage Narada is known as?',
        options: ['Deva Rishi', 'Brahma Rishi', 'Raja Rishi', 'Maha Rishi'],
        correctAnswer: 0,
        explanation: 'Narada is known as Deva Rishi (divine sage) and is famous for traveling between the three worlds.',
        difficulty: 'easy'
      },
      {
        id: 'sr-7',
        question: 'Who gave the Gayatri Mantra to the world?',
        options: ['Vasishtha', 'Vishwamitra', 'Vyasa', 'Valmiki'],
        correctAnswer: 1,
        explanation: 'Sage Vishwamitra is credited with revealing the Gayatri Mantra to humanity.',
        difficulty: 'medium'
      },
      {
        id: 'sr-8',
        question: 'Adi Shankaracharya established how many mathas?',
        options: ['2', '4', '6', '8'],
        correctAnswer: 1,
        explanation: 'Adi Shankaracharya established 4 mathas (monasteries) in the four corners of India.',
        difficulty: 'easy'
      },
      {
        id: 'sr-9',
        question: 'Sage Parashara was the father of?',
        options: ['Valmiki', 'Ved Vyasa', 'Vishwamitra', 'Vasishtha'],
        correctAnswer: 1,
        explanation: 'Sage Parashara was the father of Ved Vyasa, who was born to Satyavati.',
        difficulty: 'hard'
      },
      {
        id: 'sr-10',
        question: 'Who wrote the Ashtadhyayi, the foundational text of Sanskrit grammar?',
        options: ['Panini', 'Patanjali', 'Katyayana', 'Vyasa'],
        correctAnswer: 0,
        explanation: 'Panini authored the Ashtadhyayi, consisting of 8 chapters of grammatical rules for Sanskrit.',
        difficulty: 'medium'
      }
    ]
  }
];

export function getQuizById(id: string): Quiz | undefined {
  return quizzes.find(quiz => quiz.id === id);
}

export function getQuizzesByCategory(category: string): Quiz[] {
  return quizzes.filter(quiz => quiz.category === category);
}
