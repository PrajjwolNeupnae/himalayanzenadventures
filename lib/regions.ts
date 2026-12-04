export type RegionPackage = {
  name: string
  duration: string
}

export type Region = {
  id: string
  name: string
  country: string
  summary: string
  image: string
  alt: string
  packages: RegionPackage[]
}

export const regions: Region[] = [
  {
    id: 'khumbu',
    name: 'Khumbu',
    country: 'Nepal · Everest',
    summary: 'Everest base camp treks, the full summit, and technical peaks above the Khumbu Icefall.',
    image: '/lobuche-card.png',
    alt: 'Climbers on a glacier in the Khumbu region',
    packages: [
      { name: 'Everest Base Camp & Kala Patthar', duration: '18 days' },
      { name: 'Everest Full Summit Expedition', duration: '60–70 days' },
      { name: 'Island Peak Climb', duration: '18 days' },
      { name: 'Lobuche East Peak Climb', duration: '22 days' },
    ],
  },
  {
    id: 'annapurna',
    name: 'Annapurna',
    country: 'Nepal · Western Himalaya',
    summary: 'Classic teahouse circuits and the Annapurna Sanctuary beneath the 8,000-meter massif.',
    image: '/annapurna-card.png',
    alt: 'Snow-covered Annapurna peaks above the clouds',
    packages: [
      { name: 'Annapurna Sanctuary Trek', duration: '12 days' },
      { name: 'Annapurna Base Camp Circuit', duration: '16 days' },
    ],
  },
  {
    id: 'mustang',
    name: 'Mustang',
    country: 'Nepal · Trans-Himalaya',
    summary: 'Desert canyons and red-walled monasteries of the Kali Gandaki, with high passes and sacred Muktinath.',
    image: '/mustang-card.png',
    alt: 'Ochre canyon and monastery village in Upper Mustang',
    packages: [
      { name: 'Upper Mustang Trek', duration: '15 days' },
      { name: 'Muktinath Pilgrimage Trek', duration: '10 days' },
    ],
  },
  {
    id: 'manaslu',
    name: 'Manaslu',
    country: 'Nepal · Mansiri Himal',
    summary: 'The first 8,000-meter objective, with a striking alpine ridge and a classic teahouse approach.',
    image: '/manaslu-card.png',
    alt: 'A small expedition tent below the snowy Manaslu massif',
    packages: [
      { name: 'Manaslu Expedition', duration: '45 days' },
      { name: 'Manaslu Circuit Trek', duration: '16 days' },
    ],
  },
  {
    id: 'kailash',
    name: 'Kailash',
    country: 'Tibet · Sacred Himalaya',
    summary: 'A circumambulation of Holy Mount Kailash and the sacred waters of Lake Manasarovar.',
    image: '/kailash-card.png',
    alt: 'The sacred peak of Mount Kailash above the Tibetan plateau',
    packages: [
      { name: 'Mount Kailash Yatra', duration: '14 days' },
    ],
  },
  {
    id: 'kangchenjunga',
    name: 'Kangchenjunga',
    country: 'Nepal · Eastern Himalaya',
    summary: 'Remote base camp approaches on the third-highest peak in the world, with small teams.',
    image: '/kangchenjunga-card.png',
    alt: 'Kangchenjunga rising above the eastern Himalaya',
    packages: [
      { name: 'Kangchenjunga Base Camp Trek', duration: '20 days' },
    ],
  },
]
