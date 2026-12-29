import recipes from '../../../public/data/recipes.json'
import { fetchRecipesByCategory } from '../../../lib/utils'
import { searchRecipes } from '../../../lib/search'
import { CategoryFilters } from '@/app/ui/categories/CategoryFilters'
import { CATEGORIES, CATEGORY_LABELS } from '@/lib/categories'

interface PageProps {
  params: { category: string }
  searchParams: Record<string, string | string[] | undefined>
}

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.path }))
}

export function generateMetadata({ params }: PageProps) {
  return { title: CATEGORY_LABELS[params.category] || 'Recetas' }
}

export default function Page({ params, searchParams }: PageProps) {
  const categoryName = params.category
  const result = fetchRecipesByCategory(recipes, categoryName)

  const query =
    typeof searchParams?.query === 'string' ? searchParams.query : ''
  const searchedRecipes = searchRecipes(query, result)

  return (
    <div
      style={{
        paddingTop: 24,
        paddingBottom: 8,
        paddingLeft: 8,
        paddingRight: 8,
      }}
    >
      <CategoryFilters recipes={searchedRecipes} />
    </div>
  )
}
