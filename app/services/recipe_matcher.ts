import type Ingredient from '#models/ingredient'
import type Recipe from '#models/recipe'

export type RecipeDto = {
  id: string
  title: string
  description: string
  servings: number
  prepTimeMinutes: number
  cookTimeMinutes: number
  ingredients: Array<{
    ingredientId: string
    quantity: string
    optional?: boolean
  }>
  steps: string[]
  nutrition: Record<string, number> | null
  tags: string[]
}

export type RecipeMatchDto = {
  recipe: RecipeDto
  matchedIngredientIds: string[]
  missingIngredientIds: string[]
  matchRatio: number
  isComplete: boolean
}

export function toRecipeDto(recipe: Recipe): RecipeDto {
  const ingredients = [...(recipe.recipeIngredients ?? [])]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((item) => ({
      ingredientId: item.ingredientRef,
      quantity: item.quantity,
      ...(item.optional ? { optional: true } : {}),
    }))

  return {
    id: recipe.id,
    title: recipe.title,
    description: recipe.description,
    servings: recipe.servings,
    prepTimeMinutes: recipe.prepTimeMinutes,
    cookTimeMinutes: recipe.cookTimeMinutes,
    ingredients,
    steps: Array.isArray(recipe.steps) ? recipe.steps : [],
    nutrition: recipe.nutrition ?? null,
    tags: Array.isArray(recipe.tags) ? recipe.tags : [],
  }
}

function buildCoveredRefs(selectedIds: string[], ingredients: Ingredient[]): Set<string> {
  const familyByIngredientId = new Map<string, string>()
  for (const ingredient of ingredients) {
    if (ingredient.familyId) {
      familyByIngredientId.set(ingredient.id, ingredient.familyId)
    }
  }

  const covered = new Set<string>()
  for (const selectedId of selectedIds) {
    covered.add(selectedId)
    const familyId = familyByIngredientId.get(selectedId)
    if (familyId) {
      covered.add(familyId)
    }
  }

  return covered
}

function buildMatch(recipe: Recipe, coveredRefs: Set<string>): RecipeMatchDto | null {
  const dto = toRecipeDto(recipe)
  const required = dto.ingredients.filter((item) => !item.optional)
  const matchedIngredientIds: string[] = []
  const missingIngredientIds: string[] = []

  for (const item of required) {
    if (coveredRefs.has(item.ingredientId)) {
      matchedIngredientIds.push(item.ingredientId)
    } else {
      missingIngredientIds.push(item.ingredientId)
    }
  }

  if (matchedIngredientIds.length === 0) {
    return null
  }

  return {
    recipe: dto,
    matchedIngredientIds,
    missingIngredientIds,
    matchRatio: matchedIngredientIds.length / required.length,
    isComplete: missingIngredientIds.length === 0,
  }
}

export function matchRecipes(
  recipes: Recipe[],
  ingredientIds: string[],
  ingredients: Ingredient[]
): RecipeMatchDto[] {
  if (ingredientIds.length === 0) {
    return []
  }

  const coveredRefs = buildCoveredRefs(ingredientIds, ingredients)

  return recipes
    .map((recipe) => buildMatch(recipe, coveredRefs))
    .filter((match): match is RecipeMatchDto => match !== null)
    .sort((a, b) => {
      if (a.isComplete !== b.isComplete) {
        return a.isComplete ? -1 : 1
      }
      if (b.matchRatio !== a.matchRatio) {
        return b.matchRatio - a.matchRatio
      }
      if (a.missingIngredientIds.length !== b.missingIngredientIds.length) {
        return a.missingIngredientIds.length - b.missingIngredientIds.length
      }
      return b.matchedIngredientIds.length - a.matchedIngredientIds.length
    })
}
