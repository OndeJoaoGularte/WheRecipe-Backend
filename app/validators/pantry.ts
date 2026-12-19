import vine from '@vinejs/vine'

const CONCRETE_QUANTITY_REGEX = /^(?!.*(?:^|[^\p{L}\p{N}_])[aàá]\s+gosto(?=$|[^\p{L}\p{N}_])).+$/iu
const OPTIONAL_CONCRETE_QUANTITY_REGEX =
  /^(?:$|(?!.*(?:^|[^\p{L}\p{N}_])[aàá]\s+gosto(?=$|[^\p{L}\p{N}_])).+)$/iu

const existingIngredientId = () =>
  vine.string().trim().minLength(1).maxLength(64).exists({ table: 'ingredients', column: 'id' })

const concretePantryQuantity = () =>
  vine.string().trim().minLength(1).maxLength(120).regex(CONCRETE_QUANTITY_REGEX)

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
          .regex(OPTIONAL_CONCRETE_QUANTITY_REGEX)
          .nullable(),
      })
    )
    .maxLength(100),
})

export const matchRecipesValidator = vine.create({
  ingredientIds: vine.array(vine.string().trim().minLength(1).maxLength(64)).maxLength(100),
})
