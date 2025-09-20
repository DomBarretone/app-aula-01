const midia = [
  { id: 1, alt: 'Mídia 1' },
  { id: 2, alt: 'Mídia 2' },
  { id: 3, alt: 'Mídia 3' },
]

const artigos = [
  { id: 1, title: 'Lorem ipsum dolor sit amet', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.' },
  { id: 2, title: 'Ut enim ad minim veniam', text: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.' },
  { id: 3, title: 'Duis aute irure dolor', text: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.' },
]

const indiceDireita = Array.from({ length: 15 }, (_, i) => ({ id: i+1, label: `Seção ${i+1}` }))

const abas = ['Seção 1', 'Seção 2', 'Seção 3', 'Seção 4']

const topicos = ['Tópico 1', 'Tópico 2', 'Tópico 3', 'Tópico 4']

export default { midia, artigos, indiceDireita, abas, topicos }