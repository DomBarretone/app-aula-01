const media = [
  { id: 1, alt: 'Media 1' },
  { id: 2, alt: 'Media 2' },
  { id: 3, alt: 'Media 3' },
]

const articles = [
  { id: 1, title: 'Lorem ipsum dolor sit amet', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.' },
  { id: 2, title: 'Ut enim ad minim veniam', text: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.' },
  { id: 3, title: 'Duis aute irure dolor', text: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.' },
]

const rightIndex = Array.from({ length: 15 }, (_, i) => ({ id: i+1, label: `Section ${i+1}` }))

const tabs = ['Section 1', 'Section 2', 'Section 3', 'Section 4']

const topics = ['Topic 1', 'Topic 2', 'Topic 3', 'Topic 4']

export default { media, articles, rightIndex, tabs, topics }