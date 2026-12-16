import vine from '@vinejs/vine'

const existingIngredientId = () =>
  vine.string().trim().minLength(1).maxLength(64).exists({ table: 'ingredients', column: 'id' })

export const upsertPantryItemValidator = vine.create({
  ingredientId: existingIngredientId(),
  quantity: vine.string().trim().minLength(1).maxLength(120),
})

export const applyPantryUpdatesValidator = vine.create({
  updates: vine.array(
    vine.object({
      ingredientId: existingIngredientId(),
      quantity: vine.string().trim().maxLength(120).nullable(),
    })
  ),
})

export const matchRecipesValidator = vine.create({
  ingredientIds: vine.array(vine.string().trim().minLength(1).maxLength(64)),
})
