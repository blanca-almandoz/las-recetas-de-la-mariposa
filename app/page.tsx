import recipes from '../public/data/recipes.json'
import { searchRecipes } from '@/lib/search'
import { CategoriesWrapper } from './ui/categories/CategoriesWrapper'
import { Recommendations } from './ui/recommendations/Recommendations'
import { SectionsWrapper } from './ui/sections/SectionsWrapper'
import { CardContainer } from './ui/card/CardContainer'
import { IntroContainer } from './(overview)/IntroContainer'
import { Shelf } from './ui/favorites/Shelf'
import { mobileSidePadding } from './ui/topLevelWrapper/styles.css'

interface DateItem {
  date: string
}

// Datos mínimos de tarjeta para las estanterías de favoritos/recientes.
// Se pasan desde el servidor para que el cliente pueda resolver cualquier id
// sin importar el JSON completo de recetas en el bundle del navegador.
const cardsIndex = recipes.map((r) => ({
  id: r.id,
  title: r.title,
  time: r.time,
  image: r.image,
  category: r.category,
  difficulty: r.difficulty,
}))

export default function Home() {
  const recent = searchRecipes('', recipes)
    .sort((a: DateItem, b: DateItem) => {
      const [dayA, monthA, yearA] = a.date.split('/').map(Number)
      const [dayB, monthB, yearB] = b.date.split('/').map(Number)
      return (
        new Date(yearB, monthB - 1, dayB).getTime() -
        new Date(yearA, monthA - 1, dayA).getTime()
      )
    })
    .slice(0, 8)

  return (
    <div className={mobileSidePadding}>
      <CategoriesWrapper />
      <Recommendations recipes={cardsIndex} />
      <Shelf title="Tus favoritos" recipes={cardsIndex} />
      <CardContainer recipes={recent} hasTitle hasHorizontalScroll />
      <SectionsWrapper />
      <IntroContainer />
    </div>
  )
}
