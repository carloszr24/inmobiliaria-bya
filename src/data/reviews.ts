export type Review = {
  id: number
  name: string
  text: string
  rating: 5
}

export const REVIEWS: Review[] = [
  {
    id: 1,
    name: 'Bárbara González Martín',
    rating: 5,
    text: 'Totalmente recomendable. Llevo años alquilando apartamentos con esta inmobiliaria y todo perfecto. La dueña de la inmobiliaria es una persona correcta y muy agradable.',
  },
  {
    id: 2,
    name: 'Mari Nieves Villena Martin',
    rating: 5,
    text: 'Llevo 15 años siendo clienta de alquilar apartamentos con Bea y no tengo ninguna queja. Todo está súper limpio y muy buen trato con los clientes. Lo recomiendo.',
  },
  {
    id: 3,
    name: 'Salvador Gálvez Lorente',
    rating: 5,
    text: 'Buena persona, buen profesional y siempre con una sonrisa en la cara es lo que describe a Bea. Siempre está ahí para ayudarte con lo que necesites.',
  },
  {
    id: 4,
    name: 'Rainer Käßhöfer',
    rating: 5,
    text: 'Hier wird auch Deutsch und Englisch gesprochen, sehr guter Service. Fehlt etwas in der Wohnung, so wird es prompt erledigt.',
  },
]
