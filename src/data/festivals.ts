export type Festival = {
  slug: string
  name: string
  region: string
  title: string
  body: string
  note?: string
  accent: string
  bg: string
  ink: 'light' | 'dark'
}

// Copy approved in the project brief. Keep it concise, accurate and welcoming.
const FESTIVAL_LIST: Festival[] = [
  {
    slug: 'lohri',
    name: 'Lohri',
    region: 'Punjab',
    title: 'The Bonfire of the Harvest',
    body: 'Lohri is Punjab’s joyful midwinter festival, celebrated on the eve of Makar Sankranti to welcome a good harvest and the return of longer days. Families gather around a bonfire, offering til, gur, rewri, peanuts and popcorn to the flames, and sing folk songs honoring Dulla Bhatti, the legendary hero of Punjabi folklore remembered for protecting the poor and helping young women marry with dignity. With dhol, bhangra and gidda, it is an especially warm celebration for families welcoming a newborn or a new marriage. The next day, Maghi, is especially significant for Sikh families.',
    accent: '#E77132',
    bg: 'radial-gradient(90% 80% at 50% 100%,#c2401f 0%,#6D1028 50%,#2b0a14 100%)',
    ink: 'light',
  },
  {
    slug: 'lal-loi',
    name: 'Lal Loi',
    region: 'Sindhi community',
    title: 'The Warmth of Togetherness',
    body: 'Lal Loi is a Sindhi celebration closely related to Lohri, bringing families and communities together around festive fires. With songs, sweets, and shared celebrations, it expresses warmth, gratitude, and the joy of new beginnings.',
    accent: '#E77132',
    bg: 'radial-gradient(90% 90% at 50% 100%,#8a2a1c 0%,#3f0817 55%,#171416 100%)',
    ink: 'light',
  },
  {
    slug: 'makar-sankranti',
    name: 'Makar Sankranti',
    region: 'Across India',
    title: 'Honoring the Sun',
    body: "Celebrated across India, Makar Sankranti marks the Sun's transition into Makara (Capricorn) in the traditional Hindu solar calendar. It is associated with seasonal renewal, gratitude for nature's bounty, charity, and festive foods made with sesame and jaggery. It is also known as Makara Chaula in Odisha, Maghe Sankranti in Nepal, Ghughuti in Uttarakhand, Shishur Sankranti in Kashmir and Tusu in Jharkhand, and coincides with Makaravilakku at Sabarimala in Kerala.",
    accent: '#E3A63C',
    bg: 'linear-gradient(160deg,#f6e2b8 0%,#f0c77a 55%,#e39a3c 100%)',
    ink: 'dark',
  },
  {
    slug: 'khichdi',
    name: 'Khichdi & Dahi Chura',
    region: 'Uttar Pradesh · Bihar & Jharkhand',
    title: 'Two Names, One Warm Feast',
    body: 'In Uttar Pradesh, Makar Sankranti is fondly called Khichdi: the day often begins with a holy dip in the Ganga and gifts of rice, lentils, til and jaggery, followed by steaming khichdi shared with family. In Bihar and Jharkhand it is Dahi Chura, named for its signature dish of flattened rice with fresh curd and jaggery, enjoyed with til laddoos and tilkut while kites dance overhead.',
    accent: '#E3A63C',
    bg: 'linear-gradient(160deg,#fbeed8 0%,#f2cf96 100%)',
    ink: 'dark',
  },
  {
    slug: 'poush-sankranti',
    name: 'Poush Sankranti',
    region: 'Bengal',
    title: 'Sweetness of the New Harvest',
    body: 'In Bengal, Poush Sankranti marks the last day of the month of Poush and welcomes the new rice and date-palm jaggery (nolen gur). Kitchens fill with pithe-puli, patishapta and payesh, homes are decorated with white alpana, and many pilgrims travel to Gangasagar, where the Ganga meets the sea.',
    accent: '#C0262D',
    bg: 'linear-gradient(160deg,#8f1d22 0%,#4f0d12 100%)',
    ink: 'light',
  },
  {
    slug: 'bhugali-bihu',
    name: 'Bhugali Bihu',
    region: 'Assam',
    title: "Assam's Festival of Abundance",
    body: 'Also known as Magh Bihu, Bhogali Bihu marks the end of the harvest season in Assam. Families and communities celebrate with feasts, traditional rice delicacies, gatherings, and ceremonial bonfires that symbolize thanksgiving and togetherness.',
    note: '“Bhugali Bihu” follows our event flyer; “Bhogali Bihu” is the more widely used spelling.',
    accent: '#C0262D',
    bg: 'linear-gradient(160deg,#faf4ea 0%,#efe3cc 100%)',
    ink: 'dark',
  },
  {
    slug: 'uttarayan',
    name: 'Uttarayan',
    region: 'Gujarat',
    title: 'A Sky Full of Celebration',
    body: "In Gujarat, Uttarayan transforms the sky into a spectacular canvas of colorful kites. Rooftops come alive with families, friendly kite-flying, festive foods, and laughter as communities celebrate the Sun's northward seasonal journey.",
    accent: '#B32B72',
    bg: 'linear-gradient(180deg,#0e5b5e 0%,#116D70 45%,#3f9a92 100%)',
    ink: 'light',
  },
  {
    slug: 'sankranthi',
    name: 'Sankranthi',
    region: 'Andhra Pradesh, Telangana & Karnataka',
    title: 'Three Days of Festivity',
    body: 'For Telugu and Kannada families, Sankranthi is among the biggest festivals of the year. Telugu homes celebrate over three days (Bhogi, Sankranthi and Kanuma) with colorful muggulu at every doorstep, decorated gangireddu bulls, Haridasu singers and kites. In Karnataka, families share ellu-bella, a mix of sesame, jaggery, peanuts and coconut, with the wish: eat sesame and jaggery, and speak sweetly.',
    accent: '#E77132',
    bg: 'linear-gradient(160deg,#a5401f 0%,#5a1f10 100%)',
    ink: 'light',
  },
  {
    slug: 'bhogi',
    name: 'Bhogi',
    region: 'South India',
    title: 'Welcoming New Beginnings',
    body: 'Celebrated particularly in parts of South India, Bhogi marks the beginning of the Pongal or Sankranti festivities. It represents renewal and the symbolic letting go of the old, with homes cleaned, decorated, and prepared to welcome prosperity and fresh beginnings.',
    accent: '#C99A42',
    bg: 'linear-gradient(160deg,#6D1028 0%,#4a0a1c 100%)',
    ink: 'light',
  },
  {
    slug: 'pongal',
    name: 'Pongal',
    region: 'Tamil Nadu',
    title: 'A Harvest of Gratitude',
    body: "Pongal is Tamil Nadu's cherished multi-day harvest celebration, honoring the Sun, nature, farmers, and cattle. At its heart is the joyful tradition of cooking freshly harvested rice until it overflows, symbolizing prosperity and abundance.",
    accent: '#116D70',
    bg: 'linear-gradient(160deg,#F3E7D3 0%,#e9d6b4 100%)',
    ink: 'dark',
  },
]

/** Shown alphabetically everywhere on the site. */
export const FESTIVALS: Festival[] = [...FESTIVAL_LIST].sort((a, b) => a.name.localeCompare(b.name, 'en'))
