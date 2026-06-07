export interface Question {
  id: string;
  category: string;
  questionTa: string;
  questionEn: string;
  optionsTa: string[];
  optionsEn: string[];
  correctOptionIndex: number;
  explanationTa: string;
  explanationEn: string;
  difficulty: "எளிது" | "மத்திமம்" | "கடினம்" | "Easy" | "Medium" | "Hard";
}

export interface SubjectCategory {
  id: string;
  nameTa: string;
  nameEn: string;
  iconName: string; // symbol name
  questionCount: number;
  difficultyTa: string;
  difficultyEn: string;
  color: string;
}

export interface StudyNote {
  id: string;
  category: string;
  titleTa: string;
  titleEn: string;
  contentTa: string;
  contentEn: string;
  importantFactsTa: string[];
  importantFactsEn: string[];
}

export interface MockTest {
  id: string;
  titleTa: string;
  titleEn: string;
  questionsCount: number;
  durationMins: number;
  isPYQ: boolean;
  year?: string;
  descriptionTa: string;
  descriptionEn: string;
}

export interface AchievementBadge {
  id: string;
  titleTa: string;
  titleEn: string;
  descriptionTa: string;
  descriptionEn: string;
  icon: string;
  unlocked: boolean;
}

export const SUBJECT_CATEGORIES: SubjectCategory[] = [
  {
    id: "tamil",
    nameTa: "பொதுத் தமிழ்",
    nameEn: "General Tamil",
    iconName: "book",
    questionCount: 1200,
    difficultyTa: "மத்திமம்",
    difficultyEn: "Medium",
    color: "#3B82F6",
  },
  {
    id: "history",
    nameTa: "இந்திய வரலாறு",
    nameEn: "History of India",
    iconName: "calendar",
    questionCount: 850,
    difficultyTa: "மத்திமம்",
    difficultyEn: "Medium",
    color: "#8B5CF6",
  },
  {
    id: "polity",
    nameTa: "இந்திய ஆட்சியியல்",
    nameEn: "Indian Polity",
    iconName: "building.columns",
    questionCount: 640,
    difficultyTa: "கடினம்",
    difficultyEn: "Hard",
    color: "#EF4444",
  },
  {
    id: "geography",
    nameTa: "புவியியல்",
    nameEn: "Geography",
    iconName: "globe",
    questionCount: 500,
    difficultyTa: "எளிது",
    difficultyEn: "Easy",
    color: "#10B981",
  },
  {
    id: "science",
    nameTa: "பொது அறிவியல்",
    nameEn: "General Science",
    iconName: "flask",
    questionCount: 750,
    difficultyTa: "கடினம்",
    difficultyEn: "Hard",
    color: "#F59E0B",
  },
  {
    id: "economy",
    nameTa: "இந்தியப் பொருளாதாரம்",
    nameEn: "Indian Economy",
    iconName: "chart.line.uptrend.xyaxis",
    questionCount: 420,
    difficultyTa: "மத்திமம்",
    difficultyEn: "Medium",
    color: "#06B6D4",
  },
  {
    id: "current_affairs",
    nameTa: "நடப்பு நிகழ்வுகள்",
    nameEn: "Current Affairs",
    iconName: "newspaper",
    questionCount: 980,
    difficultyTa: "எளிது",
    difficultyEn: "Easy",
    color: "#EC4899",
  },
];

export const QUESTIONS: Question[] = [
  {
    id: "q1",
    category: "tamil",
    questionTa:
      "’எட்டுத்தொகை’ நூல்களில் முதலாவதாக வைத்து எண்ணப்படும் நூல் எது?",
    questionEn:
      'Which of the following works is counted first among the "Ettuthogai" texts?',
    optionsTa: ["அகநானூறு", "ஐங்குறுநூறு", "நற்றிணை", "பரிபாடல்"],
    optionsEn: ["Agananuru", "Aingurunuru", "Natrinai", "Paripadal"],
    correctOptionIndex: 2,
    explanationTa:
      'எட்டுத்தொகை நூல்களுள் முதலாவதாக வைத்துப் பாடப்படும் நூல் நற்றிணை ஆகும். "நற்றிணை நல்ல குறுந்தொகை ஐங்குறுநூறு ஒத்த பதிற்றுப்பத்து ஓங்கு பரிபாடல் கற்றறிந்தார் ஏத்தும் கலியோடு அகம்புறம் என்று இத்திறத்த எட்டுத்தொகை" என்ற பாடல் மூலம் இதனை அறியலாம்.',
    explanationEn:
      'Natrinai is placed first among the Ettuthogai anthologies. This is evidenced by the traditional verse: "Natrinai nalla Kurunthogai Aingurunuru..."',
    difficulty: "Easy",
  },
  {
    id: "q2",
    category: "history",
    questionTa:
      "சிந்து சமவெளி நாகரிகத்தில் கப்பல் கட்டும் தளம் கண்டறியப்பட்ட இடம் எது?",
    questionEn:
      "Where was the dockyard discovered in the Indus Valley Civilization?",
    optionsTa: ["ஹரப்பா", "மொஹஞ்சதாரோ", "லோத்தல்", "காலிபங்கன்"],
    optionsEn: ["Harappa", "Mohenjo-daro", "Lothal", "Kalibangan"],
    correctOptionIndex: 2,
    explanationTa:
      "குஜராத்தில் உள்ள லோத்தல் என்ற இடத்தில் கப்பல் கட்டும் மற்றும் செப்பனிடும் தளம் கண்டறியப்பட்டுள்ளது. இது சிந்து சமவெளி மக்களின் கடல் வாணிகத்தை உறுதிப்படுத்துகிறது.",
    explanationEn:
      "Lothal, located in Gujarat, is where a dockyard was discovered. It highlights the maritime trade activities of the Indus Valley people.",
    difficulty: "Easy",
  },
  {
    id: "q3",
    category: "polity",
    questionTa:
      "இந்திய அரசியலமைப்பின் எந்தப் பிரிவு சட்டத்தின் முன் அனைவரும் சமம் என்று கூறுகிறது?",
    questionEn:
      "Which article of the Indian Constitution states that everyone is equal before the law?",
    optionsTa: ["பிரிவு 14", "பிரிவு 15", "பிரிவு 16", "பிரிவு 17"],
    optionsEn: ["Article 14", "Article 15", "Article 16", "Article 17"],
    correctOptionIndex: 0,
    explanationTa:
      "இந்திய அரசியலமைப்பின் பிரிவு 14 சட்டத்தின் முன் அனைவரும் சமம் மற்றும் சட்டத்தின்படி அனைவருக்கும் சமமான பாதுகாப்பு என்பதை உத்தரவாதம் செய்கிறது.",
    explanationEn:
      "Article 14 of the Indian Constitution guarantees equality before the law and equal protection of the laws to all citizens.",
    difficulty: "Easy",
  },
  {
    id: "q4",
    category: "science",
    questionTa:
      "தாவரங்கள் ஒளிச்சேர்க்கை செய்வதற்குத் தேவையான முக்கியமான நிறமி எது?",
    questionEn:
      "Which is the primary pigment required for photosynthesis in plants?",
    optionsTa: [
      "கரோட்டினாய்டு",
      "பச்சையம் (குளோரோபில்)",
      "சாந்தோபில்",
      "பைக்கோபிலின்கள்",
    ],
    optionsEn: ["Carotenoid", "Chlorophyll", "Xanthophyll", "Phycobilins"],
    correctOptionIndex: 1,
    explanationTa:
      "தாவரங்கள் சூரிய ஒளியை ஈர்த்து ஒளிச்சேர்க்கை செய்வதற்கு பச்சையம் (குளோரோபில்) இன்றியமையாதது ஆகும். இது தாவரங்களின் இலைகளுக்கு பச்சை நிறத்தை அளிக்கிறது.",
    explanationEn:
      "Chlorophyll is essential for plants to absorb light energy for photosynthesis. It gives plants their characteristic green color.",
    difficulty: "Easy",
  },
  {
    id: "q5",
    category: "geography",
    questionTa:
      "உலகின் மிக உயரமான சிகரமான எவரெஸ்ட் சிகரம் எந்த நாட்டில் அமைந்துள்ளது?",
    questionEn:
      "In which country is Mount Everest, the highest peak in the world, located?",
    optionsTa: ["இந்தியா", "சீனா", "நேபாளம்", "பூடான்"],
    optionsEn: ["India", "China", "Nepal", "Bhutan"],
    correctOptionIndex: 2,
    explanationTa:
      "எவரெஸ்ட் சிகரம் நேபாளம் மற்றும் திபெத் எல்லையில் அமைந்துள்ளது, எனினும் இதன் முதன்மையான பகுதி நேபாளத்தில்தான் அமைந்துள்ளது. நேபாளத்தில் இது சாகர் மாதா என்று அழைக்கப்படுகிறது.",
    explanationEn:
      "Mount Everest is located on the border between Nepal and Tibet (China), but its peak lies in Nepal. In Nepal, it is known as Sagarmatha.",
    difficulty: "Easy",
  },
  {
    id: "q6",
    category: "economy",
    questionTa:
      "இந்தியாவில் பசுமைப் புரட்சியின் தந்தை என்று அழைக்கப்படுபவர் யார்?",
    questionEn: "Who is known as the Father of the Green Revolution in India?",
    optionsTa: [
      "Dr. வர்கீஸ் குரியன்",
      "Dr. M. S. சுவாமிநாதன்",
      "Dr. ஏ.பி.ஜே. அப்துல் கலாம்",
      "ஜவஹர்லால் நேரு",
    ],
    optionsEn: [
      "Dr. Verghese Kurien",
      "Dr. M. S. Swaminathan",
      "Dr. A. P. J. Abdul Kalam",
      "Jawaharlal Nehru",
    ],
    correctOptionIndex: 1,
    explanationTa:
      "இந்தியாவின் வேளாண் விஞ்ஞானி Dr. M. S. சுவாமிநாதன் இந்தியாவில் பசுமைப் புரட்சியை அறிமுகப்படுத்தி அதிக மகசூல் தரும் கோதுமை மற்றும் நெல் ரகங்களை பரப்பியதற்காக பசுமைப் புரட்சியின் தந்தை என்று போற்றப்படுகிறார்.",
    explanationEn:
      "Agricultural scientist Dr. M. S. Swaminathan is recognized as the Father of the Green Revolution in India for introducing high-yielding varieties of wheat and rice.",
    difficulty: "Medium",
  },
  {
    id: "q7",
    category: "current_affairs",
    questionTa:
      "தமிழ்நாட்டில் எந்தக் கீழடி அகழ்வாராய்ச்சி அருங்காட்சியகம் அமைக்கப்பட்டுள்ள மாவட்டம் எது?",
    questionEn:
      "In which district of Tamil Nadu is the Keeladi excavation museum established?",
    optionsTa: ["மதுரை", "சிவகங்கை", "ராமநாதபுரம்", "தேனி"],
    optionsEn: ["Madurai", "Sivaganga", "Ramanathapuram", "Theni"],
    correctOptionIndex: 1,
    explanationTa:
      "கீழடி அகழ்வாராய்ச்சி தளம் சிவகங்கை மாவட்டத்தில் திருப்புவனம் வட்டத்தில் அமைந்துள்ளது. இந்த நாகரிகம் வைகை நதிக்கரையில் செழித்தோங்கியது.",
    explanationEn:
      "The Keeladi excavation site is located in the Sivaganga district of Tamil Nadu. This civilization flourished along the banks of the Vaigai River.",
    difficulty: "Easy",
  },
  {
    id: "q8",
    category: "tamil",
    questionTa: "’உவமைக் கவிஞர்’ என்று அழைக்கப்படுபவர் யார்?",
    questionEn: 'Who is famously known as "Uvamai Kavignar" (Poet of Similes)?',
    optionsTa: ["பாரதியார்", "பாரதிதாசன்", "சுரதா", "நாமக்கல் கவிஞர்"],
    optionsEn: ["Bharathiyar", "Bharathidasan", "Suradha", "Namakkal Kavignar"],
    correctOptionIndex: 2,
    explanationTa:
      'உவமைகளைப் பயன்படுத்தி கவிதைகள் எழுதுவதில் வல்லவர் என்பதால் சுரதா "உவமைக் கவிஞர்" என்று அழைக்கப்படுகிறார். இவரது இயற்பெயர் இராசகோபாலன் ஆகும்.',
    explanationEn:
      'Suradha is called "Uvamai Kavignar" due to his skill in using similes extensively in poetry. His original name was Rajagopalan.',
    difficulty: "Medium",
  },
  {
    id: "q9",
    category: "polity",
    questionTa:
      "முகவுரை (Preamble) இந்திய அரசியலமைப்பின் திறவுகோல் என்று கூறியவர் யார்?",
    questionEn:
      'Who remarked that the Preamble is the "Key to the Constitution"?',
    optionsTa: [
      "Dr. B.R. அம்பேத்கர்",
      "எர்னஸ்ட் பார்கர்",
      "கே.எம். முன்ஷி",
      "ஜவஹர்லால் நேரு",
    ],
    optionsEn: [
      "Dr. B.R. Ambedkar",
      "Ernest Barker",
      "K.M. Munshi",
      "Jawaharlal Nehru",
    ],
    correctOptionIndex: 1,
    explanationTa:
      'புகழ்பெற்ற ஆங்கில அரசியல் அறிஞர் சர் எர்னஸ்ட் பார்கர் முகவுரையை அரசியலமைப்பின் "திறவுகோல்" (Keynote to the Constitution) என்று விவரித்துள்ளார்.',
    explanationEn:
      'Sir Ernest Barker, an eminent English political scientist, described the Preamble as the "keynote" to the Constitution.',
    difficulty: "Hard",
  },
  {
    id: "q10",
    category: "history",
    questionTa: "சிவாஜியின் முடிசூட்டு விழா எந்தக் கோட்டையில் நடைபெற்றது?",
    questionEn: "In which fort was Shivaji's coronation ceremony held?",
    optionsTa: [
      "செஞ்சிக்கோட்டை",
      "சிவனேரி கோட்டை",
      "ராய்காட் கோட்டை",
      "புரந்தர் கோட்டை",
    ],
    optionsEn: [
      "Gingee Fort",
      "Shivneri Fort",
      "Raigarh Fort",
      "Purandar Fort",
    ],
    correctOptionIndex: 2,
    explanationTa:
      "சத்ரபதி சிவாஜிக்கு 1674 ஜூன் 6-ல் ராய்காட் கோட்டையில் முடிசூட்டு விழா நடைபெற்றது. அங்கு அவர் சத்ரபதி என்ற பட்டத்தை ஏற்றுக்கொண்டார்.",
    explanationEn:
      "Chatrapati Shivaji was crowned at Raigarh Fort on June 6, 1674, where he assumed the title of Chatrapati.",
    difficulty: "Medium",
  },
];

export const STUDY_NOTES: StudyNote[] = [
  {
    id: "sn1",
    category: "tamil",
    titleTa: "பதினெண்கீழ்க்கணக்கு நூல்கள்",
    titleEn: "Pathinenkeelkanakku Texts",
    contentTa:
      "சங்க காலத்திற்குப் பிந்தைய காலத்தில் இயற்றப்பட்ட 18 அறநூல்களின் தொகுப்பு இதுவாகும். இதில் திருக்குறள், நாலடியார், பழமொழி நானூறு முதலியவை அடங்கும். பெரும்பாலானவை நீதி நெறிகளைப் போதிப்பவை.",
    contentEn:
      "A collection of 18 texts composed post the Sangam period, mostly focusing on ethics and moral conduct. Famous works include Tirukkural, Naladiyar, and Pazhamozhi Nanuru.",
    importantFactsTa: [
      "பதினெண்கீழ்க்கணக்கில் மிகப்பெரிய நூல் திருக்குறள் (1330 குறள்கள்).",
      "மிகச்சிறிய நூல் கார்நாற்பது (40 பாடல்கள்).",
      "ஒரே ஒரு வரலாற்று நூல் களவழி நாற்பது.",
    ],
    importantFactsEn: [
      "The largest work in this compilation is Tirukkural (1330 couplets).",
      "The smallest work is Kar Narpathu (40 songs).",
      "The only historical work in this collection is Kalavazhi Narpathu.",
    ],
  },
  {
    id: "sn2",
    category: "polity",
    titleTa: "அடிப்படை உரிமைகள் (Fundamental Rights)",
    titleEn: "Fundamental Rights",
    contentTa:
      "இந்திய அரசியலமைப்பின் பகுதி III-ல் சட்டப்பிரிவு 12 முதல் 35 வரை அடிப்படை உரிமைகள் விவரிக்கப்பட்டுள்ளன. இவை அமெரிக்க அரசியலமைப்பிலிருந்து பெறப்பட்டவை.",
    contentEn:
      "Part III of the Indian Constitution (Articles 12 to 35) defines the Fundamental Rights. These are inspired by the US Constitution's Bill of Rights.",
    importantFactsTa: [
      "ஆரம்பத்தில் 7 அடிப்படை உரிமைகள் இருந்தன, தற்போது 6 மட்டுமே உள்ளன.",
      "சொத்துரிமை (சட்டப்பிரிவு 31) 44-வது திருத்தச்சட்டம் 1978 மூலம் நீக்கப்பட்டது.",
      "பிரிவு 32 அரசியலமைப்பின் ஆன்மா என்று அம்பேத்கர் கூறுகிறார்.",
    ],
    importantFactsEn: [
      "Originally there were 7 Fundamental Rights; now there are 6.",
      "Right to Property (Article 31) was removed by the 44th Amendment in 1978.",
      "Article 32 was described by Ambedkar as the heart and soul of the Constitution.",
    ],
  },
];

export const MOCK_TESTS: MockTest[] = [
  {
    id: "mt1",
    titleTa: "முழு நீள மாதிரித் தேர்வு - 1",
    titleEn: "Full Mock Test - 1",
    questionsCount: 200,
    durationMins: 180,
    isPYQ: false,
    descriptionTa:
      "டி.என்.பி.எஸ்.சி குரூப் 4 அதிகாரப்பூர்வ பாடத்திட்டத்தின்படி வடிவமைக்கப்பட்ட பொதுத் தமிழ் மற்றும் பொது அறிவு மாதிரித் தேர்வு.",
    descriptionEn:
      "Full length test based on official TNPSC Group 4 syllabus including General Tamil and General Studies.",
  },
  {
    id: "mt2",
    titleTa: "குரூப் 4 முந்தைய ஆண்டு வினாத்தாள் - 2024",
    titleEn: "Group 4 Previous Year Paper - 2024",
    questionsCount: 200,
    durationMins: 180,
    isPYQ: true,
    year: "2024",
    descriptionTa:
      "2024 ஆம் ஆண்டு நடைபெற்ற உண்மையான குரூப் 4 வினாத்தாள் மற்றும் விடைகள்.",
    descriptionEn:
      "Original Group 4 exam question paper from the year 2024 with answers.",
  },
  {
    id: "mt3",
    titleTa: "குரூப் 4 முந்தைய ஆண்டு வினாத்தாள் - 2022",
    titleEn: "Group 4 Previous Year Paper - 2022",
    questionsCount: 200,
    durationMins: 180,
    isPYQ: true,
    year: "2022",
    descriptionTa:
      "2022 ஆம் ஆண்டு நடைபெற்ற உண்மையான குரூப் 4 வினாத்தாள் மற்றும் விடைகள்.",
    descriptionEn:
      "Original Group 4 exam question paper from the year 2022 with answers.",
  },
];

export const ACHIEVEMENTS: AchievementBadge[] = [
  {
    id: "streak_3",
    titleTa: "தொடர் நாயகன் (3 நாட்கள்)",
    titleEn: "Streak Master (3 Days)",
    descriptionTa: "தொடர்ந்து 3 நாட்கள் படித்துப் பயிற்சி செய்தமைக்காக.",
    descriptionEn: "For studying and practicing 3 days in a row.",
    icon: "flame.fill",
    unlocked: true,
  },
  {
    id: "first_100",
    titleTa: "சதமடித்தவர்",
    titleEn: "Centurion",
    descriptionTa: "100 கேள்விகளுக்குச் சரியாகப் பதிலளித்தமைக்காக.",
    descriptionEn: "For answering 100 questions correctly.",
    icon: "trophy.fill",
    unlocked: true,
  },
  {
    id: "perfect_score",
    titleTa: "துல்லிய திலகம்",
    titleEn: "Perfect Scorer",
    descriptionTa: "ஏதேனும் ஒரு தேர்வில் 100% துல்லியமாக விடையளித்தமைக்காக.",
    descriptionEn: "For achieving 100% accuracy in any quiz.",
    icon: "star.circle.fill",
    unlocked: false,
  },
  {
    id: "mock_champ",
    titleTa: "முழுத்தேர்வு வீரன்",
    titleEn: "Mock Champion",
    descriptionTa: "முழு நீள மாதிரித் தேர்வை வெற்றிகரமாக முடித்தமைக்காக.",
    descriptionEn: "For successfully completing a full length mock test.",
    icon: "checkmark.seal.fill",
    unlocked: false,
  },
];
