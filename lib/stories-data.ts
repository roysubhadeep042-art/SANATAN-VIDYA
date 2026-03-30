export interface StoryScene {
  id: string;
  title: string;
  description: string;
  narration: string;
  characters: string[];
  setting: string;
  mood: 'peaceful' | 'dramatic' | 'mystical' | 'heroic' | 'emotional';
}

export interface AnimatedStory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  duration: string;
  thumbnail: string;
  scenes: StoryScene[];
  lessons: string[];
  characters: {
    name: string;
    role: string;
    description: string;
  }[];
}

export const animatedStories: AnimatedStory[] = [
  {
    id: 'bhagavad-gita-essence',
    title: 'The Divine Song',
    subtitle: 'Essence of Bhagavad Gita',
    description: 'Experience the timeless wisdom of the Bhagavad Gita through an animated journey on the battlefield of Kurukshetra.',
    category: 'Epics',
    duration: '15 mins',
    thumbnail: '/stories/gita-thumbnail.jpg',
    scenes: [
      {
        id: 'gita-1',
        title: 'The Battlefield',
        description: 'Arjuna faces his greatest moral dilemma',
        narration: 'On the sacred field of Kurukshetra, two great armies stand ready for battle. In the midst stands the mighty warrior Arjuna, his chariot positioned between the opposing forces. His charioteer is none other than Lord Krishna himself.',
        characters: ['Arjuna', 'Krishna'],
        setting: 'Kurukshetra battlefield at dawn',
        mood: 'dramatic'
      },
      {
        id: 'gita-2',
        title: 'The Despair',
        description: 'Arjuna lays down his bow',
        narration: 'As Arjuna surveys the battlefield, he sees his teachers, uncles, cousins, and friends on both sides. Overwhelmed with grief, his bow slips from his hands. "I cannot fight my own family," he declares, sinking into despair.',
        characters: ['Arjuna', 'Krishna'],
        setting: 'Arjuna\'s chariot',
        mood: 'emotional'
      },
      {
        id: 'gita-3',
        title: 'The Teaching Begins',
        description: 'Krishna imparts divine wisdom',
        narration: 'Lord Krishna smiles gently at his beloved friend. "You grieve for those who should not be grieved for. The wise grieve neither for the living nor the dead. The soul is eternal, it was never born and will never die."',
        characters: ['Krishna', 'Arjuna'],
        setting: 'Divine light surrounding the chariot',
        mood: 'mystical'
      },
      {
        id: 'gita-4',
        title: 'Karma Yoga',
        description: 'The path of selfless action',
        narration: 'Krishna teaches: "You have the right to perform your duty, but not to the fruits of your actions. Do not let the fruits be your motive, nor let your attachment be to inaction. Perform every action with your heart fixed on the Supreme."',
        characters: ['Krishna', 'Arjuna'],
        setting: 'Vision of cosmic work',
        mood: 'peaceful'
      },
      {
        id: 'gita-5',
        title: 'The Universal Form',
        description: 'Krishna reveals his cosmic form',
        narration: 'Arjuna asks to see Krishna\'s divine form. In that moment, the Lord reveals the Vishvarupa - all of creation, all beings, all time contained within one infinite form. Arjuna trembles with awe and devotion.',
        characters: ['Krishna', 'Arjuna'],
        setting: 'Cosmic vision',
        mood: 'mystical'
      },
      {
        id: 'gita-6',
        title: 'The Resolution',
        description: 'Arjuna picks up his bow',
        narration: 'His doubts cleared by divine wisdom, Arjuna stands tall. "My delusion is destroyed. I have regained my memory through your grace. I am firm, free from doubt. I will act according to your word." He picks up his Gandiva bow.',
        characters: ['Arjuna', 'Krishna'],
        setting: 'Battlefield at sunrise',
        mood: 'heroic'
      }
    ],
    lessons: [
      'The soul is eternal and beyond physical death',
      'Perform your duty without attachment to results',
      'True yoga is equanimity in success and failure',
      'Surrender to the divine will brings peace',
      'Knowledge and devotion lead to liberation'
    ],
    characters: [
      {
        name: 'Arjuna',
        role: 'The Seeker',
        description: 'The greatest archer, who represents the sincere spiritual seeker facing life\'s dilemmas'
      },
      {
        name: 'Krishna',
        role: 'The Divine Teacher',
        description: 'The Supreme Lord appearing as Arjuna\'s charioteer and friend, who reveals the path to liberation'
      }
    ]
  },
  {
    id: 'rama-sita-vivah',
    title: 'The Divine Wedding',
    subtitle: 'Rama and Sita Vivah',
    description: 'Witness the beautiful story of how Lord Rama won Sita\'s hand by breaking the mighty Shiva Dhanush.',
    category: 'Epics',
    duration: '12 mins',
    thumbnail: '/stories/vivah-thumbnail.jpg',
    scenes: [
      {
        id: 'vivah-1',
        title: 'The Prophecy',
        description: 'Sita\'s destiny awaits',
        narration: 'In the prosperous kingdom of Mithila, King Janaka had found a miraculous child while plowing the sacred field. He named her Sita, meaning "furrow." Astrologers foretold she would marry the one who could string the divine bow of Lord Shiva.',
        characters: ['King Janaka', 'Sita'],
        setting: 'Mithila Palace',
        mood: 'mystical'
      },
      {
        id: 'vivah-2',
        title: 'The Swayamvara',
        description: 'Princes gather from far and wide',
        narration: 'Kings and princes from across Bharatavarsha gathered for the Swayamvara. The challenge: lift and string the Pinaka, Lord Shiva\'s bow. Many powerful warriors tried and failed, their pride humbled before the divine weapon.',
        characters: ['Various Kings', 'Sita', 'King Janaka'],
        setting: 'Grand palace hall',
        mood: 'dramatic'
      },
      {
        id: 'vivah-3',
        title: 'Rama Steps Forward',
        description: 'The prince of Ayodhya approaches',
        narration: 'Sage Vishwamitra gestured to the young prince from Ayodhya. Rama, serene and graceful, approached the massive bow. The assembly watched in hushed anticipation. Sita\'s heart recognized him even before their eyes met.',
        characters: ['Rama', 'Vishwamitra', 'Sita'],
        setting: 'Before the Shiva Dhanush',
        mood: 'peaceful'
      },
      {
        id: 'vivah-4',
        title: 'The Bow Breaks',
        description: 'Rama accomplishes the impossible',
        narration: 'With effortless grace, Rama lifted the bow that thousands had failed to move. As he strung it, the bow bent like a reed, and with a thunderous crack that echoed through the heavens, it broke in two. The gods showered flowers from above.',
        characters: ['Rama', 'Sita', 'King Janaka'],
        setting: 'Palace hall with divine light',
        mood: 'heroic'
      },
      {
        id: 'vivah-5',
        title: 'The Sacred Union',
        description: 'Rama and Sita wed',
        narration: 'With sacred fires as witness and Vedic mantras filling the air, Rama and Sita were united in marriage. King Dasharatha arrived with his royal entourage. All four brothers - Rama, Bharata, Lakshmana, and Shatrughna - wed the four daughters of Janaka and Kushadhvaja.',
        characters: ['Rama', 'Sita', 'King Janaka', 'King Dasharatha'],
        setting: 'Sacred marriage altar',
        mood: 'peaceful'
      }
    ],
    lessons: [
      'Divine unions are predestined by karma',
      'True strength is gentle and controlled',
      'Dharma guides the righteous to their destiny',
      'Sacred ceremonies honor the divine in relationships'
    ],
    characters: [
      {
        name: 'Rama',
        role: 'The Divine Prince',
        description: 'Prince of Ayodhya, the seventh avatar of Lord Vishnu, embodiment of dharma'
      },
      {
        name: 'Sita',
        role: 'The Divine Consort',
        description: 'Princess of Mithila, avatar of Goddess Lakshmi, embodiment of purity and devotion'
      },
      {
        name: 'King Janaka',
        role: 'The Wise Ruler',
        description: 'Philosopher king of Mithila, known for his wisdom and spiritual attainment'
      }
    ]
  },
  {
    id: 'hanuman-lanka',
    title: 'The Leap of Faith',
    subtitle: 'Hanuman\'s Journey to Lanka',
    description: 'Experience the incredible story of Hanuman\'s great leap across the ocean to find Mother Sita.',
    category: 'Epics',
    duration: '14 mins',
    thumbnail: '/stories/hanuman-thumbnail.jpg',
    scenes: [
      {
        id: 'hanuman-1',
        title: 'The Mission',
        description: 'Hanuman accepts the challenge',
        narration: 'At the southern tip of Bharatavarsha, the Vanara army stood before the vast ocean. Lanka lay beyond, where Ravana held Sita captive. "Who among us can cross this mighty ocean?" asked Jambavan. All eyes turned to Hanuman.',
        characters: ['Hanuman', 'Jambavan', 'Angada'],
        setting: 'Ocean shore',
        mood: 'dramatic'
      },
      {
        id: 'hanuman-2',
        title: 'Remembering His Power',
        description: 'Jambavan awakens Hanuman\'s memory',
        narration: 'Jambavan spoke: "Son of the Wind, you have forgotten your own power! As a child, you leaped toward the sun itself. No one is your equal in strength or speed." As he heard these words, Hanuman began to remember, and his form began to grow.',
        characters: ['Hanuman', 'Jambavan'],
        setting: 'Beach with rising mountains',
        mood: 'mystical'
      },
      {
        id: 'hanuman-3',
        title: 'The Great Leap',
        description: 'Hanuman soars across the ocean',
        narration: 'Growing to immense size, Hanuman climbed Mount Mahendra. With the mountain crumbling beneath his feet from the force of his leap, he launched himself into the sky, crying "Jai Shri Ram!" The ocean parted below as he soared like a comet.',
        characters: ['Hanuman'],
        setting: 'Sky above the ocean',
        mood: 'heroic'
      },
      {
        id: 'hanuman-4',
        title: 'The Obstacles',
        description: 'Challenges appear mid-flight',
        narration: 'Surasa, mother of serpents, tried to swallow him - but Hanuman outsmarted her with wisdom. The demon Simhika grabbed his shadow - he defeated her with valor. Each obstacle only strengthened his resolve to serve his Lord.',
        characters: ['Hanuman', 'Surasa', 'Simhika'],
        setting: 'Mid-ocean sky',
        mood: 'dramatic'
      },
      {
        id: 'hanuman-5',
        title: 'Finding Sita',
        description: 'The devoted servant meets the divine mother',
        narration: 'In the Ashoka Vatika of Lanka, Hanuman found Mother Sita, radiant despite her captivity. He presented Rama\'s ring and delivered his message of hope. Sita\'s eyes filled with grateful tears as she blessed the faithful messenger.',
        characters: ['Hanuman', 'Sita'],
        setting: 'Ashoka garden at night',
        mood: 'emotional'
      },
      {
        id: 'hanuman-6',
        title: 'The Return',
        description: 'Hanuman brings hope back',
        narration: 'After burning Lanka with his flaming tail, Hanuman returned with Sita\'s Chudamani jewel. "I have found her!" he announced joyfully. The vanara army erupted in celebration. Soon, Rama would cross the ocean to rescue his beloved.',
        characters: ['Hanuman', 'Rama', 'Sugriva'],
        setting: 'Ocean shore at dawn',
        mood: 'heroic'
      }
    ],
    lessons: [
      'Devotion can overcome any obstacle',
      'True strength is used in service of righteousness',
      'We often forget our own divine potential',
      'Faith moves mountains (and leaps oceans)'
    ],
    characters: [
      {
        name: 'Hanuman',
        role: 'The Devoted Servant',
        description: 'Son of Vayu, the ultimate devotee of Lord Rama, embodiment of strength and bhakti'
      },
      {
        name: 'Sita',
        role: 'The Captive Queen',
        description: 'Held prisoner in Lanka, unwavering in her faith in Rama'
      },
      {
        name: 'Jambavan',
        role: 'The Ancient Bear',
        description: 'Wise counselor who awakens Hanuman to his forgotten powers'
      }
    ]
  },
  {
    id: 'samudra-manthan',
    title: 'Churning of the Ocean',
    subtitle: 'Samudra Manthan',
    description: 'Witness the cosmic event where gods and demons churned the ocean of milk for the nectar of immortality.',
    category: 'Mythology',
    duration: '13 mins',
    thumbnail: '/stories/manthan-thumbnail.jpg',
    scenes: [
      {
        id: 'manthan-1',
        title: 'The Curse',
        description: 'Indra loses his power',
        narration: 'When Sage Durvasa\'s gift of a divine garland was disrespected, he cursed the Devas to lose their strength. The Asuras, seizing the opportunity, conquered the heavens. The gods, weakened and desperate, approached Lord Vishnu for help.',
        characters: ['Indra', 'Durvasa', 'Devas'],
        setting: 'Heavenly court',
        mood: 'dramatic'
      },
      {
        id: 'manthan-2',
        title: 'The Divine Plan',
        description: 'Vishnu guides the gods',
        narration: 'Lord Vishnu advised: "Churn the Ocean of Milk with Mount Mandara as the churning rod and Vasuki the serpent as the rope. The nectar of immortality, Amrita, will emerge. But you will need the Asuras\' help - promise to share the nectar."',
        characters: ['Vishnu', 'Devas'],
        setting: 'Vaikuntha',
        mood: 'mystical'
      },
      {
        id: 'manthan-3',
        title: 'The Great Churning',
        description: 'Gods and demons work together',
        narration: 'Mount Mandara was placed on the tortoise-form of Vishnu. Devas held Vasuki\'s tail, Asuras his head. Back and forth they pulled, churning the cosmic ocean. Treasures began to emerge - the divine elephant, the celestial horse, the wish-fulfilling tree.',
        characters: ['Devas', 'Asuras', 'Vishnu as Kurma'],
        setting: 'Ocean of Milk',
        mood: 'heroic'
      },
      {
        id: 'manthan-4',
        title: 'The Poison',
        description: 'Shiva saves creation',
        narration: 'But before the nectar came Halahala, a poison so deadly it could destroy all creation. As it spread across the universe, Lord Shiva appeared. He gathered the poison and drank it, holding it in his throat which turned blue, earning him the name Neelakantha.',
        characters: ['Shiva', 'Parvati', 'Devas'],
        setting: 'Cosmic ocean with spreading darkness',
        mood: 'dramatic'
      },
      {
        id: 'manthan-5',
        title: 'Divine Emergence',
        description: 'Treasures rise from the depths',
        narration: 'Finally, Goddess Lakshmi emerged in full radiance, choosing Vishnu as her eternal consort. Dhanvantari, physician of the gods, rose holding the pot of Amrita. Both sides prepared to claim the immortal nectar.',
        characters: ['Lakshmi', 'Dhanvantari', 'Vishnu'],
        setting: 'Ocean surface with divine light',
        mood: 'mystical'
      },
      {
        id: 'manthan-6',
        title: 'Mohini\'s Trick',
        description: 'Vishnu ensures victory for dharma',
        narration: 'The Asuras seized the Amrita, but Vishnu took the form of Mohini, an enchanting maiden. Mesmerized, the Asuras let her distribute the nectar. She gave it all to the Devas, who regained their immortality and power.',
        characters: ['Vishnu as Mohini', 'Devas', 'Asuras'],
        setting: 'Grand distribution hall',
        mood: 'mystical'
      }
    ],
    lessons: [
      'Good and evil must sometimes cooperate for greater goals',
      'Self-sacrifice protects the universe',
      'Patience in difficult work brings great rewards',
      'Divine wisdom triumphs over brute force'
    ],
    characters: [
      {
        name: 'Vishnu',
        role: 'The Preserver',
        description: 'Supreme Lord who orchestrates the churning and ensures dharma\'s victory'
      },
      {
        name: 'Shiva',
        role: 'The Protector',
        description: 'The great Lord who drinks the cosmic poison to save creation'
      },
      {
        name: 'Lakshmi',
        role: 'The Divine Mother',
        description: 'Goddess of prosperity who emerges from the ocean and chooses Vishnu'
      }
    ]
  },
  {
    id: 'prahlad-story',
    title: 'The Devotee Prince',
    subtitle: 'Story of Prahlad',
    description: 'The inspiring tale of young Prahlad whose unwavering devotion to Lord Vishnu overcame the tyranny of his demon father.',
    category: 'Mythology',
    duration: '11 mins',
    thumbnail: '/stories/prahlad-thumbnail.jpg',
    scenes: [
      {
        id: 'prahlad-1',
        title: 'The Demon King',
        description: 'Hiranyakashipu\'s terrible boon',
        narration: 'Through severe penance, the demon king Hiranyakashipu obtained a boon from Brahma: he could not be killed by man or beast, inside or outside, by day or night, by any weapon. Drunk with power, he declared himself God and forbade worship of Vishnu.',
        characters: ['Hiranyakashipu', 'Brahma'],
        setting: 'Dark palace throne room',
        mood: 'dramatic'
      },
      {
        id: 'prahlad-2',
        title: 'The Divine Child',
        description: 'Prahlad\'s devotion blooms',
        narration: 'But Hiranyakashipu\'s own son Prahlad, blessed by Sage Narada while still in his mother\'s womb, was born a devotee of Lord Vishnu. The child spoke only of Vishnu\'s glory, seeing the Lord everywhere and in everything.',
        characters: ['Prahlad', 'Narada'],
        setting: 'Temple garden',
        mood: 'peaceful'
      },
      {
        id: 'prahlad-3',
        title: 'The Trials',
        description: 'Hiranyakashipu tries to kill his son',
        narration: 'Enraged by his son\'s devotion, Hiranyakashipu ordered Prahlad killed. Soldiers threw him off cliffs, poisonous serpents bit him, elephants trampled him, fire burned around him - yet the child emerged unharmed, always chanting "Narayana, Narayana."',
        characters: ['Prahlad', 'Hiranyakashipu'],
        setting: 'Various torture scenes',
        mood: 'dramatic'
      },
      {
        id: 'prahlad-4',
        title: 'Holika\'s Fire',
        description: 'The demoness meets her end',
        narration: 'Hiranyakashipu\'s sister Holika, who had a boon to remain unburned by fire, sat in a blazing pyre with Prahlad in her lap. But as she burned to ash, the devoted child sat unharmed, protected by his faith. This is why we celebrate Holi.',
        characters: ['Prahlad', 'Holika'],
        setting: 'Massive bonfire',
        mood: 'dramatic'
      },
      {
        id: 'prahlad-5',
        title: 'The Challenge',
        description: 'Where is your Vishnu?',
        narration: '"Where is your Vishnu?" roared Hiranyakashipu, striking a palace pillar. "Is he in this pillar?" Prahlad replied calmly: "He is in the pillar, in you, in me, everywhere." In that moment, the pillar exploded with divine light.',
        characters: ['Prahlad', 'Hiranyakashipu'],
        setting: 'Palace hall',
        mood: 'mystical'
      },
      {
        id: 'prahlad-6',
        title: 'Narasimha Appears',
        description: 'The Lord protects his devotee',
        narration: 'From the shattered pillar emerged Narasimha - half-man, half-lion. At twilight (neither day nor night), on the threshold (neither inside nor outside), placing Hiranyakashipu on his lap, he destroyed the demon with his claws. Young Prahlad was crowned king.',
        characters: ['Narasimha', 'Prahlad', 'Hiranyakashipu'],
        setting: 'Palace threshold at twilight',
        mood: 'heroic'
      }
    ],
    lessons: [
      'True devotion cannot be destroyed by any force',
      'God protects those who surrender to Him',
      'Evil, however powerful, eventually meets its end',
      'Divine presence exists everywhere for those who seek'
    ],
    characters: [
      {
        name: 'Prahlad',
        role: 'The Child Devotee',
        description: 'Son of the demon king, whose pure devotion made him immortal in spiritual history'
      },
      {
        name: 'Narasimha',
        role: 'The Protector Avatar',
        description: 'Half-man, half-lion avatar of Vishnu who appears to save his devotee'
      },
      {
        name: 'Hiranyakashipu',
        role: 'The Demon King',
        description: 'Prahlad\'s father, whose ego and hatred led to his destruction'
      }
    ]
  }
];

export function getStoryById(id: string): AnimatedStory | undefined {
  return animatedStories.find(story => story.id === id);
}

export function getStoriesByCategory(category: string): AnimatedStory[] {
  return animatedStories.filter(story => story.category === category);
}
