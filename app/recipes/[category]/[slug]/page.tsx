import { notFound } from 'next/navigation'
import { DetailsPage } from '@/app/ui/details-page/DetailsPage'
import { fetchRecipesBySlug } from '../../../../lib/utils'
import { slugify } from '@/lib/slug'
import { TopLevelWrapper } from '@/app/ui/topLevelWrapper/TopLevelWrapper'
import recipes from '../../../../public/data/recipes.json'
import { buildRecipeJsonLd } from '@/lib/recipeJsonLd'
import { RecordView } from '@/app/ui/favorites/RecordView'

type RouteParams = { category: string; slug: string }

export function generateStaticParams() {
  return recipes.map((r) => ({ category: r.category, slug: slugify(r.title) }))
}

export function generateMetadata({ params }: { params: RouteParams }) {
  const recipe = fetchRecipesBySlug(recipes, params.slug)[0]
  if (!recipe) return {}

  const description = `Receta de ${recipe.title}${
    recipe.author ? ` por ${recipe.author}` : ''
  }. Ingredientes y preparación paso a paso.`

  return {
    title: recipe.title,
    description,
    openGraph: {
      title: recipe.title,
      description,
      type: 'article',
      ...(recipe.image ? { images: [recipe.image] } : {}),
    },
  }
}

export default async function Page({ params }: { params: RouteParams }) {
  const recipe = fetchRecipesBySlug(recipes, params.slug)

  if (!recipe.length) notFound()

  const jsonLd = buildRecipeJsonLd(recipe[0])

  return (
    <TopLevelWrapper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <RecordView id={recipe[0].id} />
      {/* key: al cambiar de receta se reinician los comensales */}
      <DetailsPage key={recipe[0].id} recipe={recipe} />
    </TopLevelWrapper>
  )
}
