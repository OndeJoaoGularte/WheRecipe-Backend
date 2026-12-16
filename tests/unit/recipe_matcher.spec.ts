import { test } from '@japa/runner'
import { matchRecipes } from '#services/recipe_matcher'
import type Ingredient from '#models/ingredient'
import type Recipe from '#models/recipe'

function fakeIngredient(id: string, familyId: string | null = null): Ingredient {
  return { id, familyId } as unknown as Ingredient
}

function fakeRecipe(
  id: string,
  items: Array<{ ingredientRef: string; quantity?: string; optional?: boolean }>
): Recipe {
  return {
    id,
    title: id,
    description: '',
    servings: 2,
    prepTimeMinutes: 5,
    cookTimeMinutes: 10,
    steps: [],
    tags: [],
    nutrition: null,
    recipeIngredients: items.map((item, index) => ({
      ingredientRef: item.ingredientRef,
      quantity: item.quantity ?? '1',
      optional: Boolean(item.optional),
      sortOrder: index,
    })),
  } as unknown as Recipe
}

test.group('recipe_matcher', () => {
  test('returns empty array when no ingredients are selected', ({ assert }) => {
    const recipes = [fakeRecipe('omelete', [{ ingredientRef: 'ovo' }])]
    assert.deepEqual(matchRecipes(recipes, [], []), [])
  })

  test('matches family requirement when a member ingredient is selected', ({ assert }) => {
    const ingredients = [fakeIngredient('ovo', null), fakeIngredient('queijo-mussarela', 'queijo')]
    const recipes = [
      fakeRecipe('omelete-queijo', [
        { ingredientRef: 'ovo' },
        { ingredientRef: 'queijo' },
        { ingredientRef: 'oregano', optional: true },
      ]),
    ]

    const results = matchRecipes(recipes, ['ovo', 'queijo-mussarela'], ingredients)

    assert.lengthOf(results, 1)
    assert.isTrue(results[0].isComplete)
    assert.equal(results[0].matchRatio, 1)
    assert.deepEqual(results[0].matchedIngredientIds, ['ovo', 'queijo'])
    assert.deepEqual(results[0].missingIngredientIds, [])
  })

  test('orders complete recipes ahead of partial matches by ratio', ({ assert }) => {
    const ingredients = [fakeIngredient('ovo'), fakeIngredient('pao'), fakeIngredient('presunto')]
    const recipes = [
      fakeRecipe('parcial-1-de-3', [
        { ingredientRef: 'ovo' },
        { ingredientRef: 'pao' },
        { ingredientRef: 'presunto' },
      ]),
      fakeRecipe('completa', [{ ingredientRef: 'ovo' }]),
      fakeRecipe('parcial-1-de-2', [{ ingredientRef: 'ovo' }, { ingredientRef: 'pao' }]),
    ]

    const results = matchRecipes(recipes, ['ovo'], ingredients)

    assert.deepEqual(
      results.map((r) => r.recipe.id),
      ['completa', 'parcial-1-de-2', 'parcial-1-de-3']
    )
    assert.isTrue(results[0].isComplete)
    assert.isFalse(results[1].isComplete)
    assert.equal(results[1].matchRatio, 0.5)
  })
})
