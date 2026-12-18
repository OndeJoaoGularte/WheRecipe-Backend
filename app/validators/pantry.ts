import vine from '@vinejs/vine'

const existingIngredientId = () =>
  vine.string().trim().minLength(1).maxLength(64).exists({ table: 'ingredients', column: 'id' })

const concretePantryQuantity = () =>
  vine
    .string()
    .trim()
    .minLength(1)
    .maxLength(120)
    .regex(/^(?!a gosto$).+/i)

export const upsertPantryItemValidator = vine.create({
  ingredientId: existingIngredientId(),
  quantity: concretePantryQuantity(),
})

export const applyPantryUpdatesValidator = vine.create({
  updates: vine
    .array(
      vine.object({
        ingredientId: existingIngredientId(),
        quantity: vine
          .string()
          .trim()
          .maxLength(120)
          .regex(/^$|^(?!a gosto$).+/i)
          .nullable(),
      })
    )
    .maxLength(100),
})

export const matchRecipesValidator = vine.create({
  ingredientIds: vine.array(vine.string().trim().minLength(1).maxLength(64)).maxLength(100),
})
