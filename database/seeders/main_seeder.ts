import { BaseSeeder } from '@adonisjs/lucid/seeders'
import db from '@adonisjs/lucid/services/db'
import IngredientCategory from '#models/ingredient_category'
import IngredientFamily from '#models/ingredient_family'
import Ingredient from '#models/ingredient'
import Recipe from '#models/recipe'
import RecipeIngredient from '#models/recipe_ingredient'

const categories = [
  { id: 'laticinios', name: 'Laticínios' },
  { id: 'frios', name: 'Frios' },
  { id: 'carnes', name: 'Carnes e ovos' },
  { id: 'graos', name: 'Grãos e cereais' },
  { id: 'massas', name: 'Massas e pães' },
  { id: 'legumes', name: 'Legumes e verduras' },
  { id: 'frutas', name: 'Frutas' },
  { id: 'temperos', name: 'Temperos' },
  { id: 'oleos', name: 'Óleos e gorduras' },
  { id: 'mercearia', name: 'Mercearia' },
]

/**
 * Families allow interchangeable substitutes (any milk, any cheese, any oil).
 * Spices are NOT a family — oregano must not cover basil, etc.
 */
const families = [
  { id: 'leite', name: 'Leite' },
  { id: 'queijo', name: 'Queijo' },
  { id: 'oleo', name: 'Óleo' },
]

const ingredients: Array<{
  id: string
  name: string
  categoryId: string
  familyId?: string
  aliases?: string[]
}> = [
  // Laticínios
  {
    id: 'leite-integral',
    name: 'Leite integral',
    categoryId: 'laticinios',
    familyId: 'leite',
    aliases: ['leite'],
  },
  {
    id: 'leite-semidesnatado',
    name: 'Leite semidesnatado',
    categoryId: 'laticinios',
    familyId: 'leite',
  },
  {
    id: 'leite-desnatado',
    name: 'Leite desnatado',
    categoryId: 'laticinios',
    familyId: 'leite',
  },
  {
    id: 'leite-vegetal',
    name: 'Leite vegetal',
    categoryId: 'laticinios',
    familyId: 'leite',
    aliases: ['leite de amêndoa', 'leite de soja', 'leite de aveia', 'leite de coco'],
  },
  { id: 'creme-de-leite', name: 'Creme de leite', categoryId: 'laticinios' },
  { id: 'leite-condensado', name: 'Leite condensado', categoryId: 'laticinios' },
  { id: 'iogurte-natural', name: 'Iogurte natural', categoryId: 'laticinios' },
  { id: 'requeijao', name: 'Requeijão', categoryId: 'laticinios' },
  {
    id: 'queijo-mussarela',
    name: 'Mussarela',
    categoryId: 'laticinios',
    familyId: 'queijo',
    aliases: ['queijo', 'muçarela'],
  },
  {
    id: 'queijo-parmesao',
    name: 'Parmesão',
    categoryId: 'laticinios',
    familyId: 'queijo',
    aliases: ['queijo'],
  },
  {
    id: 'queijo-prato',
    name: 'Queijo prato',
    categoryId: 'laticinios',
    familyId: 'queijo',
  },
  {
    id: 'queijo-minas',
    name: 'Queijo minas',
    categoryId: 'laticinios',
    familyId: 'queijo',
  },
  {
    id: 'manteiga',
    name: 'Manteiga',
    categoryId: 'laticinios',
    aliases: ['margarina'],
  },

  // Frios
  { id: 'presunto', name: 'Presunto', categoryId: 'frios' },
  { id: 'bacon', name: 'Bacon', categoryId: 'frios' },
  { id: 'salsicha', name: 'Salsicha', categoryId: 'frios' },
  { id: 'mortadela', name: 'Mortadela', categoryId: 'frios' },

  // Carnes e ovos
  {
    id: 'frango',
    name: 'Frango',
    categoryId: 'carnes',
    aliases: ['peito de frango', 'coxinha da asa'],
  },
  { id: 'carne-moida', name: 'Carne moída', categoryId: 'carnes', aliases: ['carne'] },
  { id: 'carne-bovina', name: 'Carne bovina', categoryId: 'carnes', aliases: ['bife'] },
  { id: 'linguica', name: 'Linguiça', categoryId: 'carnes' },
  { id: 'ovo', name: 'Ovo', categoryId: 'carnes', aliases: ['ovos'] },
  { id: 'atum', name: 'Atum (lata)', categoryId: 'carnes', aliases: ['atum'] },

  // Grãos e cereais
  { id: 'arroz', name: 'Arroz', categoryId: 'graos' },
  { id: 'feijao', name: 'Feijão', categoryId: 'graos' },
  { id: 'lentilha', name: 'Lentilha', categoryId: 'graos' },
  { id: 'aveia', name: 'Aveia', categoryId: 'graos' },
  {
    id: 'farinha',
    name: 'Farinha de trigo',
    categoryId: 'graos',
    aliases: ['farinha'],
  },
  { id: 'fuba', name: 'Fubá', categoryId: 'graos' },
  { id: 'milho', name: 'Milho (lata ou congelado)', categoryId: 'graos', aliases: ['milho'] },

  // Massas e pães
  {
    id: 'massa',
    name: 'Massa',
    categoryId: 'massas',
    aliases: ['macarrão', 'espaguete', 'penne'],
  },
  { id: 'pao', name: 'Pão', categoryId: 'massas' },
  { id: 'pao-de-forma', name: 'Pão de forma', categoryId: 'massas' },
  { id: 'tapioca', name: 'Goma de tapioca', categoryId: 'massas', aliases: ['tapioca'] },
  { id: 'wrap', name: 'Tortilha / wrap', categoryId: 'massas' },

  // Legumes e verduras
  { id: 'batata', name: 'Batata', categoryId: 'legumes', aliases: ['batatas'] },
  { id: 'batata-doce', name: 'Batata-doce', categoryId: 'legumes' },
  { id: 'cenoura', name: 'Cenoura', categoryId: 'legumes' },
  { id: 'abobrinha', name: 'Abobrinha', categoryId: 'legumes' },
  { id: 'berinjela', name: 'Berinjela', categoryId: 'legumes' },
  { id: 'brocolis', name: 'Brócolis', categoryId: 'legumes' },
  { id: 'couve', name: 'Couve', categoryId: 'legumes' },
  { id: 'alface', name: 'Alface', categoryId: 'legumes' },
  { id: 'pepino', name: 'Pepino', categoryId: 'legumes' },
  { id: 'pimentao', name: 'Pimentão', categoryId: 'legumes' },
  { id: 'cebola', name: 'Cebola', categoryId: 'legumes' },
  { id: 'tomate', name: 'Tomate', categoryId: 'legumes' },
  { id: 'alho', name: 'Alho', categoryId: 'legumes' },
  { id: 'mandioca', name: 'Mandioca', categoryId: 'legumes', aliases: ['aipim', 'macaxeira'] },
  { id: 'abobora', name: 'Abóbora', categoryId: 'legumes' },

  // Frutas
  { id: 'banana', name: 'Banana', categoryId: 'frutas' },
  { id: 'maca', name: 'Maçã', categoryId: 'frutas' },
  { id: 'limao', name: 'Limão', categoryId: 'frutas' },
  { id: 'laranja', name: 'Laranja', categoryId: 'frutas' },
  { id: 'morango', name: 'Morango', categoryId: 'frutas' },
  { id: 'abacate', name: 'Abacate', categoryId: 'frutas' },

  // Temperos (sem família — cada um é exigência específica)
  { id: 'sal', name: 'Sal', categoryId: 'temperos' },
  { id: 'pimenta', name: 'Pimenta-do-reino', categoryId: 'temperos', aliases: ['pimenta'] },
  { id: 'manjericao', name: 'Manjericão', categoryId: 'temperos' },
  {
    id: 'tempero-verde',
    name: 'Tempero verde',
    categoryId: 'temperos',
    aliases: ['cheiro-verde', 'salsa', 'salsinha'],
  },
  { id: 'cebolinha', name: 'Cebolinha', categoryId: 'temperos' },
  { id: 'oregano', name: 'Orégano', categoryId: 'temperos' },
  { id: 'canela', name: 'Canela', categoryId: 'temperos' },
  { id: 'cominho', name: 'Cominho', categoryId: 'temperos' },
  {
    id: 'colorau',
    name: 'Colorau / urucum',
    categoryId: 'temperos',
    aliases: ['colorau', 'urucum'],
  },
  { id: 'pimenta-calabresa', name: 'Pimenta calabresa', categoryId: 'temperos' },
  { id: 'curry', name: 'Curry', categoryId: 'temperos' },
  { id: 'paprika', name: 'Páprica', categoryId: 'temperos' },
  { id: 'louro', name: 'Folha de louro', categoryId: 'temperos', aliases: ['louro'] },

  // Óleos
  {
    id: 'oleo-soja',
    name: 'Óleo',
    categoryId: 'oleos',
    familyId: 'oleo',
    aliases: ['óleo de soja', 'óleo de girassol'],
  },
  {
    id: 'azeite',
    name: 'Azeite',
    categoryId: 'oleos',
    familyId: 'oleo',
  },

  // Mercearia
  {
    id: 'molho-tomate',
    name: 'Molho de tomate',
    categoryId: 'mercearia',
    aliases: ['molho'],
  },
  { id: 'acucar', name: 'Açúcar', categoryId: 'mercearia' },
  { id: 'mel', name: 'Mel', categoryId: 'mercearia' },
  { id: 'vinagre', name: 'Vinagre', categoryId: 'mercearia' },
  { id: 'shoyu', name: 'Shoyu', categoryId: 'mercearia', aliases: ['molho de soja'] },
  { id: 'mostarda', name: 'Mostarda', categoryId: 'mercearia' },
  { id: 'maionese', name: 'Maionese', categoryId: 'mercearia' },
  { id: 'ketchup', name: 'Ketchup', categoryId: 'mercearia' },
  { id: 'fermento', name: 'Fermento em pó', categoryId: 'mercearia' },
  { id: 'chocolate-po', name: 'Chocolate em pó', categoryId: 'mercearia' },
  { id: 'cafe', name: 'Café', categoryId: 'mercearia' },
  { id: 'caldo-legumes', name: 'Caldo de legumes', categoryId: 'mercearia' },
  { id: 'ervilha', name: 'Ervilha (lata)', categoryId: 'mercearia', aliases: ['ervilha'] },
  { id: 'grao-de-bico', name: 'Grão-de-bico', categoryId: 'mercearia' },
]

type SeedRecipe = {
  id: string
  title: string
  description: string
  servings: number
  prepTimeMinutes: number
  cookTimeMinutes: number
  ingredients: Array<{ ingredientId: string; quantity: string; optional?: boolean }>
  steps: string[]
  nutrition: Record<string, number>
  tags: string[]
}

const recipes: SeedRecipe[] = [
  {
    id: 'macarrao-requeijao',
    title: 'Macarrão ao molho de requeijão',
    description:
      'Massa cremosa com requeijão e molho de tomate — ideal quando a geladeira está quase vazia.',
    servings: 2,
    prepTimeMinutes: 10,
    cookTimeMinutes: 15,
    ingredients: [
      { ingredientId: 'massa', quantity: '200 g' },
      { ingredientId: 'requeijao', quantity: '150 g' },
      { ingredientId: 'molho-tomate', quantity: '1 xícara' },
      { ingredientId: 'oregano', quantity: 'a gosto' },
      { ingredientId: 'alho', quantity: '2 dentes', optional: true },
      { ingredientId: 'sal', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Cozinhe a massa em água fervente com sal até ficar al dente.',
      'Em uma frigideira, aqueça o molho de tomate com orégano e alho.',
      'Desligue o fogo, misture o requeijão até ficar cremoso.',
      'Escorra a massa, misture ao molho e sirva.',
    ],
    nutrition: { calories: 480, carbs: 62, protein: 16, fat: 18, sugar: 8 },
    tags: ['rápido', 'almoço', 'massa', 'vegetariano'],
  },
  {
    id: 'omelete-simples',
    title: 'Omelete de queijo',
    description: 'Clássico rápido para qualquer refeição do dia.',
    servings: 1,
    prepTimeMinutes: 5,
    cookTimeMinutes: 8,
    ingredients: [
      { ingredientId: 'ovo', quantity: '2 unidades' },
      { ingredientId: 'queijo', quantity: '50 g' },
      { ingredientId: 'cebolinha', quantity: 'a gosto' },
      { ingredientId: 'manteiga', quantity: '1 colher de chá', optional: true },
      { ingredientId: 'sal', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Bata os ovos com cebolinha e sal.',
      'Derreta a manteiga em uma frigideira antiaderente.',
      'Despeje os ovos e espalhe o queijo por cima.',
      'Dobre ao meio quando estiver quase firme e sirva.',
    ],
    nutrition: { calories: 320, carbs: 2, protein: 22, fat: 24, sugar: 1 },
    tags: ['rápido', 'café da manhã', 'proteína', 'vegetariano'],
  },
  {
    id: 'frango-refogado',
    title: 'Frango refogado com arroz',
    description: 'Prato do dia a dia com poucos ingredientes e bastante sabor.',
    servings: 2,
    prepTimeMinutes: 15,
    cookTimeMinutes: 25,
    ingredients: [
      { ingredientId: 'frango', quantity: '300 g' },
      { ingredientId: 'arroz', quantity: '1 xícara' },
      { ingredientId: 'cebola', quantity: '1/2 unidade' },
      { ingredientId: 'alho', quantity: '2 dentes' },
      { ingredientId: 'tempero-verde', quantity: 'a gosto' },
      { ingredientId: 'oleo', quantity: '1 colher de sopa', optional: true },
      { ingredientId: 'sal', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Tempere o frango e refogue com óleo, cebola e alho.',
      'Cozinhe até dourar e ficar macio; finalize com tempero verde.',
      'Prepare o arroz normalmente.',
      'Sirva o frango sobre o arroz.',
    ],
    nutrition: { calories: 520, carbs: 55, protein: 38, fat: 14, sugar: 2 },
    tags: ['almoço', 'jantar', 'proteína'],
  },
  {
    id: 'batata-assada',
    title: 'Batata assada temperada',
    description: 'Acompanhamento crocante por fora e macio por dentro.',
    servings: 2,
    prepTimeMinutes: 10,
    cookTimeMinutes: 35,
    ingredients: [
      { ingredientId: 'batata', quantity: '4 médias' },
      { ingredientId: 'paprika', quantity: '1 colher de chá' },
      { ingredientId: 'oleo', quantity: '2 colheres de sopa' },
      { ingredientId: 'alho', quantity: '2 dentes', optional: true },
      { ingredientId: 'sal', quantity: 'a gosto', optional: true },
      { ingredientId: 'pimenta', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Corte as batatas em cubos ou fatias.',
      'Misture com óleo, páprica, alho, sal e pimenta.',
      'Asse a 200°C por cerca de 35 minutos, mexendo na metade do tempo.',
      'Sirva quente.',
    ],
    nutrition: { calories: 280, carbs: 42, protein: 5, fat: 10, sugar: 2 },
    tags: ['acompanhamento', 'vegetariano', 'vegano'],
  },
  {
    id: 'risoto-tomate',
    title: 'Arroz cremoso de tomate',
    description: 'Versão simples inspirada em risoto, sem ingredientes caros.',
    servings: 2,
    prepTimeMinutes: 10,
    cookTimeMinutes: 25,
    ingredients: [
      { ingredientId: 'arroz', quantity: '1 xícara' },
      { ingredientId: 'tomate', quantity: '2 unidades' },
      { ingredientId: 'cebola', quantity: '1/2 unidade' },
      { ingredientId: 'requeijao', quantity: '3 colheres de sopa' },
      { ingredientId: 'manjericao', quantity: 'a gosto' },
      { ingredientId: 'manteiga', quantity: '1 colher de sopa', optional: true },
      { ingredientId: 'sal', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Refogue a cebola na manteiga até murchar.',
      'Adicione o tomate picado e cozinhe até formar um molho.',
      'Acrescente o arroz, cubra com água quente e cozinhe mexendo.',
      'Finalize com requeijão e manjericão.',
    ],
    nutrition: { calories: 410, carbs: 58, protein: 10, fat: 14, sugar: 6 },
    tags: ['almoço', 'cremoso', 'vegetariano'],
  },
  {
    id: 'misto-quente',
    title: 'Misto quente na frigideira',
    description: 'Lanche rápido com pão, queijo e presunto.',
    servings: 1,
    prepTimeMinutes: 3,
    cookTimeMinutes: 6,
    ingredients: [
      { ingredientId: 'pao', quantity: '2 fatias' },
      { ingredientId: 'queijo', quantity: '2 fatias' },
      { ingredientId: 'presunto', quantity: '2 fatias' },
      { ingredientId: 'manteiga', quantity: '1 colher de chá', optional: true },
    ],
    steps: [
      'Monte o sanduíche com queijo e presunto.',
      'Passe manteiga por fora das fatias de pão.',
      'Doure dos dois lados na frigideira até o queijo derreter.',
    ],
    nutrition: { calories: 380, carbs: 28, protein: 20, fat: 20, sugar: 3 },
    tags: ['lanche', 'rápido'],
  },
  {
    id: 'panqueca-simples',
    title: 'Panquecas de leite',
    description: 'Massa leve para café da manhã ou lanche da tarde.',
    servings: 2,
    prepTimeMinutes: 10,
    cookTimeMinutes: 15,
    ingredients: [
      { ingredientId: 'farinha', quantity: '1 xícara' },
      { ingredientId: 'leite', quantity: '1 xícara' },
      { ingredientId: 'ovo', quantity: '1 unidade' },
      { ingredientId: 'acucar', quantity: '1 colher de sopa', optional: true },
      { ingredientId: 'manteiga', quantity: 'para untar', optional: true },
      { ingredientId: 'sal', quantity: 'pitada', optional: true },
    ],
    steps: [
      'Misture farinha, leite, ovo, açúcar e sal até ficar homogêneo.',
      'Aqueça uma frigideira untada.',
      'Despeje porções da massa e doure dos dois lados.',
      'Sirva com o acompanhamento que preferir.',
    ],
    nutrition: { calories: 340, carbs: 48, protein: 12, fat: 10, sugar: 8 },
    tags: ['café da manhã', 'lanche', 'vegetariano'],
  },
  {
    id: 'banana-aveia',
    title: 'Mingau de banana com aveia',
    description: 'Café da manhã quentinho em poucos minutos.',
    servings: 1,
    prepTimeMinutes: 5,
    cookTimeMinutes: 8,
    ingredients: [
      { ingredientId: 'banana', quantity: '1 unidade' },
      { ingredientId: 'aveia', quantity: '4 colheres de sopa' },
      { ingredientId: 'leite', quantity: '1 xícara' },
      { ingredientId: 'canela', quantity: 'a gosto', optional: true },
      { ingredientId: 'acucar', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Amasse a banana em uma panela.',
      'Adicione leite e aveia e cozinhe em fogo baixo.',
      'Mexa até engrossar.',
      'Finalize com canela e açúcar se desejar.',
    ],
    nutrition: { calories: 310, carbs: 52, protein: 10, fat: 6, sugar: 18 },
    tags: ['café da manhã', 'doce', 'vegetariano'],
  },
  {
    id: 'mingau-vegano',
    title: 'Mingau vegano de banana',
    description: 'Mesma ideia do mingau clássico, mas só fecha se você tiver leite vegetal.',
    servings: 1,
    prepTimeMinutes: 5,
    cookTimeMinutes: 8,
    ingredients: [
      { ingredientId: 'banana', quantity: '1 unidade' },
      { ingredientId: 'aveia', quantity: '4 colheres de sopa' },
      { ingredientId: 'leite-vegetal', quantity: '1 xícara' },
      { ingredientId: 'canela', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Amasse a banana em uma panela.',
      'Adicione o leite vegetal e a aveia e cozinhe em fogo baixo.',
      'Mexa até engrossar e finalize com canela.',
    ],
    nutrition: { calories: 290, carbs: 50, protein: 8, fat: 5, sugar: 16 },
    tags: ['café da manhã', 'vegetariano', 'vegano'],
  },
  {
    id: 'feijao-tropeiro-simples',
    title: 'Feijão com ovo e cebola',
    description: 'Inspiração mineira simplificada para o dia a dia.',
    servings: 2,
    prepTimeMinutes: 10,
    cookTimeMinutes: 15,
    ingredients: [
      { ingredientId: 'feijao', quantity: '2 xícaras (cozido)' },
      { ingredientId: 'ovo', quantity: '2 unidades' },
      { ingredientId: 'cebola', quantity: '1/2 unidade' },
      { ingredientId: 'alho', quantity: '1 dente' },
      { ingredientId: 'tempero-verde', quantity: 'a gosto' },
      { ingredientId: 'oleo', quantity: '1 colher de sopa', optional: true },
      { ingredientId: 'sal', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Refogue cebola e alho no óleo.',
      'Adicione o feijão e o tempero verde, aqueça bem.',
      'Faça os ovos fritos ou mexidos à parte.',
      'Sirva o feijão com o ovo por cima.',
    ],
    nutrition: { calories: 390, carbs: 36, protein: 22, fat: 16, sugar: 3 },
    tags: ['almoço', 'brasileira', 'vegetariano'],
  },
  {
    id: 'molho-tomate-caseiro',
    title: 'Molho de tomate rápido',
    description: 'Base versátil para massas, arroz ou frango.',
    servings: 4,
    prepTimeMinutes: 8,
    cookTimeMinutes: 20,
    ingredients: [
      { ingredientId: 'tomate', quantity: '4 unidades' },
      { ingredientId: 'cebola', quantity: '1/2 unidade' },
      { ingredientId: 'alho', quantity: '2 dentes' },
      { ingredientId: 'manjericao', quantity: 'a gosto' },
      { ingredientId: 'oleo', quantity: '1 colher de sopa', optional: true },
      { ingredientId: 'sal', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Refogue cebola e alho no óleo.',
      'Adicione os tomates picados e cozinhe até desmanchar.',
      'Tempere com sal e manjericão; amasse levemente.',
      'Use na hora ou guarde na geladeira.',
    ],
    nutrition: { calories: 70, carbs: 9, protein: 2, fat: 3, sugar: 5 },
    tags: ['base', 'vegetariano', 'vegano'],
  },
  {
    id: 'strogonoff-frango',
    title: 'Strogonoff de frango',
    description: 'Clássico brasileiro cremoso para almoço de fim de semana.',
    servings: 3,
    prepTimeMinutes: 15,
    cookTimeMinutes: 25,
    ingredients: [
      { ingredientId: 'frango', quantity: '400 g' },
      { ingredientId: 'creme-de-leite', quantity: '1 caixa' },
      { ingredientId: 'molho-tomate', quantity: '1/2 xícara' },
      { ingredientId: 'cebola', quantity: '1/2 unidade' },
      { ingredientId: 'alho', quantity: '2 dentes' },
      { ingredientId: 'mostarda', quantity: '1 colher de chá', optional: true },
      { ingredientId: 'oleo', quantity: '1 colher de sopa', optional: true },
      { ingredientId: 'sal', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Refogue cebola e alho no óleo.',
      'Adicione o frango em cubos e doure.',
      'Acrescente molho de tomate e mostarda; cozinhe alguns minutos.',
      'Desligue o fogo, misture o creme de leite e sirva com arroz.',
    ],
    nutrition: { calories: 450, carbs: 12, protein: 36, fat: 28, sugar: 6 },
    tags: ['almoço', 'cremoso', 'proteína'],
  },
  {
    id: 'bife-acebolado',
    title: 'Bife acebolado',
    description: 'Prato rápido com carne e bastante cebola dourada.',
    servings: 2,
    prepTimeMinutes: 10,
    cookTimeMinutes: 15,
    ingredients: [
      { ingredientId: 'carne-bovina', quantity: '2 bifes' },
      { ingredientId: 'cebola', quantity: '1 unidade' },
      { ingredientId: 'alho', quantity: '2 dentes' },
      { ingredientId: 'oleo', quantity: '1 colher de sopa' },
      { ingredientId: 'pimenta', quantity: 'a gosto', optional: true },
      { ingredientId: 'sal', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Tempere os bifes com sal, alho e pimenta.',
      'Sele em óleo quente dos dois lados.',
      'Reserve a carne e doure a cebola na mesma frigideira.',
      'Sirva o bife com a cebola por cima.',
    ],
    nutrition: { calories: 420, carbs: 8, protein: 34, fat: 26, sugar: 3 },
    tags: ['almoço', 'jantar', 'proteína'],
  },
  {
    id: 'carne-moida-refogada',
    title: 'Carne moída refogada',
    description: 'Base versátil para arroz, batata ou recheio de panqueca.',
    servings: 3,
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    ingredients: [
      { ingredientId: 'carne-moida', quantity: '400 g' },
      { ingredientId: 'cebola', quantity: '1 unidade' },
      { ingredientId: 'alho', quantity: '2 dentes' },
      { ingredientId: 'tomate', quantity: '1 unidade' },
      { ingredientId: 'colorau', quantity: '1 colher de chá' },
      { ingredientId: 'oleo', quantity: '1 colher de sopa', optional: true },
      { ingredientId: 'sal', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Refogue cebola e alho no óleo.',
      'Adicione a carne moída e doure bem.',
      'Acrescente tomate e colorau; cozinhe até secar o líquido.',
      'Ajuste o sal e sirva.',
    ],
    nutrition: { calories: 380, carbs: 6, protein: 32, fat: 24, sugar: 3 },
    tags: ['almoço', 'brasileira', 'proteína'],
  },
  {
    id: 'arroz-carreteiro',
    title: 'Arroz de forno rápido',
    description: 'Sobras de arroz viram um prato completo com queijo e milho.',
    servings: 3,
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    ingredients: [
      { ingredientId: 'arroz', quantity: '3 xícaras (cozido)' },
      { ingredientId: 'queijo', quantity: '100 g' },
      { ingredientId: 'milho', quantity: '1 xícara' },
      { ingredientId: 'requeijao', quantity: '3 colheres de sopa' },
      { ingredientId: 'presunto', quantity: '100 g', optional: true },
      { ingredientId: 'oregano', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Misture o arroz com milho, requeijão e presunto picado.',
      'Coloque em um refratário e cubra com queijo.',
      'Polvilhe orégano e leve ao forno até gratinar.',
      'Sirva quente.',
    ],
    nutrition: { calories: 460, carbs: 52, protein: 20, fat: 18, sugar: 4 },
    tags: ['almoço', 'forno', 'sobras'],
  },
  {
    id: 'salada-simples',
    title: 'Salada de alface, tomate e pepino',
    description: 'Acompanhamento leve e fresco em minutos.',
    servings: 2,
    prepTimeMinutes: 10,
    cookTimeMinutes: 0,
    ingredients: [
      { ingredientId: 'alface', quantity: '1 maço' },
      { ingredientId: 'tomate', quantity: '2 unidades' },
      { ingredientId: 'pepino', quantity: '1/2 unidade' },
      { ingredientId: 'azeite', quantity: '1 colher de sopa' },
      { ingredientId: 'limao', quantity: '1/2 unidade', optional: true },
      { ingredientId: 'sal', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Lave e pique alface, tomate e pepino.',
      'Tempere com azeite, limão e sal.',
      'Sirva na hora.',
    ],
    nutrition: { calories: 90, carbs: 8, protein: 2, fat: 6, sugar: 4 },
    tags: ['acompanhamento', 'rápido', 'leve', 'vegetariano', 'vegano'],
  },
  {
    id: 'pure-batata',
    title: 'Purê de batata',
    description: 'Acompanhamento cremoso clássico de almoço.',
    servings: 3,
    prepTimeMinutes: 10,
    cookTimeMinutes: 25,
    ingredients: [
      { ingredientId: 'batata', quantity: '4 médias' },
      { ingredientId: 'leite', quantity: '1/2 xícara' },
      { ingredientId: 'manteiga', quantity: '1 colher de sopa' },
      { ingredientId: 'sal', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Cozinhe as batatas até ficarem macias.',
      'Amasse ainda quentes.',
      'Misture leite morno e manteiga até ficar cremoso.',
      'Ajuste o sal e sirva.',
    ],
    nutrition: { calories: 260, carbs: 38, protein: 5, fat: 9, sugar: 3 },
    tags: ['acompanhamento', 'cremoso', 'vegetariano'],
  },
  {
    id: 'sopa-legumes',
    title: 'Sopa de legumes',
    description: 'Conforto em panela única com o que tem na gaveta de verduras.',
    servings: 4,
    prepTimeMinutes: 15,
    cookTimeMinutes: 30,
    ingredients: [
      { ingredientId: 'batata', quantity: '2 unidades' },
      { ingredientId: 'cenoura', quantity: '2 unidades' },
      { ingredientId: 'cebola', quantity: '1 unidade' },
      { ingredientId: 'alho', quantity: '2 dentes' },
      { ingredientId: 'caldo-legumes', quantity: '1 tablete', optional: true },
      { ingredientId: 'tempero-verde', quantity: 'a gosto' },
      { ingredientId: 'oleo', quantity: '1 colher de sopa', optional: true },
      { ingredientId: 'sal', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Refogue cebola e alho no óleo.',
      'Adicione batata e cenoura picadas, cubra com água e o caldo.',
      'Cozinhe até amolecer; amasse parte dos legumes se quiser mais corpo.',
      'Finalize com tempero verde.',
    ],
    nutrition: { calories: 180, carbs: 28, protein: 4, fat: 5, sugar: 6 },
    tags: ['jantar', 'leve', 'vegetariano', 'vegano'],
  },
  {
    id: 'ovos-mexidos',
    title: 'Ovos mexidos cremosos',
    description: 'Café da manhã ou jantar rápido com poucos ingredientes.',
    servings: 1,
    prepTimeMinutes: 3,
    cookTimeMinutes: 5,
    ingredients: [
      { ingredientId: 'ovo', quantity: '3 unidades' },
      { ingredientId: 'manteiga', quantity: '1 colher de chá' },
      { ingredientId: 'leite', quantity: '1 colher de sopa', optional: true },
      { ingredientId: 'cebolinha', quantity: 'a gosto', optional: true },
      { ingredientId: 'sal', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Bata os ovos com leite e sal.',
      'Derreta a manteiga em fogo baixo.',
      'Mexa os ovos até ficarem cremosos.',
      'Finalize com cebolinha.',
    ],
    nutrition: { calories: 290, carbs: 2, protein: 18, fat: 22, sugar: 1 },
    tags: ['rápido', 'café da manhã', 'jantar', 'vegetariano'],
  },
  {
    id: 'tapioca-queijo',
    title: 'Tapioca de queijo',
    description: 'Lanche nordestino rápido na frigideira.',
    servings: 1,
    prepTimeMinutes: 5,
    cookTimeMinutes: 5,
    ingredients: [
      { ingredientId: 'tapioca', quantity: '3 colheres de sopa' },
      { ingredientId: 'queijo', quantity: '2 fatias' },
      { ingredientId: 'manteiga', quantity: 'para untar', optional: true },
    ],
    steps: [
      'Espalhe a goma peneirada em frigideira antiaderente.',
      'Quando firmar, vire e coloque o queijo.',
      'Dobre ao meio e sirva quente.',
    ],
    nutrition: { calories: 280, carbs: 32, protein: 12, fat: 10, sugar: 1 },
    tags: ['lanche', 'rápido', 'brasileira', 'vegetariano'],
  },
  {
    id: 'wrap-frango',
    title: 'Wrap de frango',
    description: 'Opção prática para levar ou comer no sofá.',
    servings: 2,
    prepTimeMinutes: 15,
    cookTimeMinutes: 10,
    ingredients: [
      { ingredientId: 'wrap', quantity: '2 unidades' },
      { ingredientId: 'frango', quantity: '200 g' },
      { ingredientId: 'alface', quantity: '4 folhas' },
      { ingredientId: 'tomate', quantity: '1 unidade' },
      { ingredientId: 'requeijao', quantity: '2 colheres de sopa' },
      { ingredientId: 'pimenta', quantity: 'a gosto', optional: true },
      { ingredientId: 'sal', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Tempere e grelhe o frango; desfie.',
      'Espalhe requeijão na tortilha.',
      'Recheie com frango, alface e tomate.',
      'Enrole e sirva.',
    ],
    nutrition: { calories: 390, carbs: 34, protein: 28, fat: 14, sugar: 4 },
    tags: ['lanche', 'almoço', 'rápido'],
  },
  {
    id: 'macarrao-alho-oleo',
    title: 'Macarrão alho e óleo',
    description: 'Receita italiana minimalista para noites sem ideia.',
    servings: 2,
    prepTimeMinutes: 5,
    cookTimeMinutes: 15,
    ingredients: [
      { ingredientId: 'massa', quantity: '200 g' },
      { ingredientId: 'alho', quantity: '4 dentes' },
      { ingredientId: 'azeite', quantity: '3 colheres de sopa' },
      { ingredientId: 'pimenta-calabresa', quantity: 'a gosto', optional: true },
      { ingredientId: 'queijo-parmesao', quantity: 'a gosto', optional: true },
      { ingredientId: 'sal', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Cozinhe a massa al dente.',
      'Doure o alho fatiado no azeite (não queime).',
      'Misture a massa escorrida com o azeite e a pimenta.',
      'Sirva com parmesão se tiver.',
    ],
    nutrition: { calories: 430, carbs: 58, protein: 12, fat: 16, sugar: 2 },
    tags: ['rápido', 'massa', 'jantar', 'vegetariano'],
  },
  {
    id: 'bolo-caneca',
    title: 'Bolo de caneca de chocolate',
    description: 'Doce individual no micro-ondas em poucos minutos.',
    servings: 1,
    prepTimeMinutes: 5,
    cookTimeMinutes: 2,
    ingredients: [
      { ingredientId: 'farinha', quantity: '4 colheres de sopa' },
      { ingredientId: 'acucar', quantity: '3 colheres de sopa' },
      { ingredientId: 'chocolate-po', quantity: '2 colheres de sopa' },
      { ingredientId: 'leite', quantity: '3 colheres de sopa' },
      { ingredientId: 'ovo', quantity: '1 unidade' },
      { ingredientId: 'oleo', quantity: '2 colheres de sopa' },
      { ingredientId: 'fermento', quantity: '1/2 colher de chá' },
    ],
    steps: [
      'Misture todos os ingredientes em uma caneca grande.',
      'Leve ao micro-ondas por cerca de 1,5 a 2 minutos.',
      'Espere um pouco e sirva.',
    ],
    nutrition: { calories: 520, carbs: 62, protein: 10, fat: 24, sugar: 32 },
    tags: ['doce', 'rápido', 'lanche', 'vegetariano'],
  },
  {
    id: 'vitamina-banana',
    title: 'Vitamina de banana',
    description: 'Bebida rápida para o café ou pós-treino leve.',
    servings: 1,
    prepTimeMinutes: 5,
    cookTimeMinutes: 0,
    ingredients: [
      { ingredientId: 'banana', quantity: '1 unidade' },
      { ingredientId: 'leite', quantity: '1 copo' },
      { ingredientId: 'aveia', quantity: '1 colher de sopa', optional: true },
      { ingredientId: 'mel', quantity: '1 colher de chá', optional: true },
      { ingredientId: 'canela', quantity: 'pitada', optional: true },
    ],
    steps: [
      'Bata a banana com o leite no liquidificador.',
      'Acrescente aveia, mel e canela se desejar.',
      'Sirva gelada ou em temperatura ambiente.',
    ],
    nutrition: { calories: 250, carbs: 40, protein: 9, fat: 5, sugar: 24 },
    tags: ['bebida', 'café da manhã', 'rápido', 'vegetariano'],
  },
  {
    id: 'guacamole-simples',
    title: 'Guacamole simples',
    description: 'Pasta de abacate para petisco ou acompanhamento.',
    servings: 2,
    prepTimeMinutes: 10,
    cookTimeMinutes: 0,
    ingredients: [
      { ingredientId: 'abacate', quantity: '1 unidade madura' },
      { ingredientId: 'limao', quantity: '1/2 unidade' },
      { ingredientId: 'tomate', quantity: '1/2 unidade' },
      { ingredientId: 'cebola', quantity: '2 colheres de sopa' },
      { ingredientId: 'sal', quantity: 'a gosto', optional: true },
      { ingredientId: 'pimenta', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Amasse o abacate com o limão.',
      'Misture tomate e cebola picados.',
      'Ajuste sal e pimenta e sirva na hora.',
    ],
    nutrition: { calories: 180, carbs: 12, protein: 3, fat: 14, sugar: 2 },
    tags: ['petisco', 'rápido', 'vegetariano', 'vegano'],
  },
  {
    id: 'curry-frango',
    title: 'Frango ao curry',
    description: 'Toque mais específico com curry e creme de leite.',
    servings: 3,
    prepTimeMinutes: 15,
    cookTimeMinutes: 25,
    ingredients: [
      { ingredientId: 'frango', quantity: '400 g' },
      { ingredientId: 'curry', quantity: '1 colher de sopa' },
      { ingredientId: 'creme-de-leite', quantity: '1 caixa' },
      { ingredientId: 'cebola', quantity: '1 unidade' },
      { ingredientId: 'alho', quantity: '2 dentes' },
      { ingredientId: 'oleo', quantity: '1 colher de sopa' },
      { ingredientId: 'sal', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Refogue cebola e alho no óleo.',
      'Adicione o frango e o curry; doure.',
      'Abaixe o fogo, misture o creme de leite e cozinhe até engrossar.',
      'Sirva com arroz.',
    ],
    nutrition: { calories: 440, carbs: 8, protein: 34, fat: 28, sugar: 3 },
    tags: ['almoço', 'específico', 'proteína'],
  },
  {
    id: 'bruschetta-tomate',
    title: 'Bruschetta de tomate e manjericão',
    description: 'Entrada italiana simples — precisa de manjericão de verdade.',
    servings: 2,
    prepTimeMinutes: 10,
    cookTimeMinutes: 5,
    ingredients: [
      { ingredientId: 'pao', quantity: '4 fatias' },
      { ingredientId: 'tomate', quantity: '2 unidades' },
      { ingredientId: 'manjericao', quantity: 'folhas a gosto' },
      { ingredientId: 'alho', quantity: '1 dente' },
      { ingredientId: 'azeite', quantity: '2 colheres de sopa' },
      { ingredientId: 'sal', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Toste o pão e esfregue o alho por cima.',
      'Misture tomate picado, manjericão, azeite e sal.',
      'Cubra as fatias e sirva na hora.',
    ],
    nutrition: { calories: 260, carbs: 32, protein: 6, fat: 12, sugar: 4 },
    tags: ['lanche', 'entrada', 'específico', 'vegetariano', 'vegano'],
  },
  {
    id: 'lentilha-refogada',
    title: 'Lentilha refogada',
    description: 'Opção vegetariana protéica, boa também para virada de ano.',
    servings: 3,
    prepTimeMinutes: 10,
    cookTimeMinutes: 30,
    ingredients: [
      { ingredientId: 'lentilha', quantity: '1 xícara' },
      { ingredientId: 'cebola', quantity: '1 unidade' },
      { ingredientId: 'alho', quantity: '2 dentes' },
      { ingredientId: 'cenoura', quantity: '1 unidade', optional: true },
      { ingredientId: 'louro', quantity: '1 folha', optional: true },
      { ingredientId: 'oleo', quantity: '1 colher de sopa', optional: true },
      { ingredientId: 'sal', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Cozinhe a lentilha até ficar macia (ou use pré-cozida).',
      'Refogue cebola, alho e cenoura.',
      'Misture a lentilha, a folha de louro e ajuste o sal.',
      'Sirva como acompanhamento ou prato principal.',
    ],
    nutrition: { calories: 280, carbs: 40, protein: 16, fat: 5, sugar: 4 },
    tags: ['vegetariano', 'vegano', 'almoço', 'proteína'],
  },
  {
    id: 'pao-alho',
    title: 'Pão de alho na frigideira',
    description: 'Acompanhamento rápido com alho, manteiga e orégano.',
    servings: 2,
    prepTimeMinutes: 5,
    cookTimeMinutes: 8,
    ingredients: [
      { ingredientId: 'pao', quantity: '4 fatias' },
      { ingredientId: 'alho', quantity: '2 dentes' },
      { ingredientId: 'manteiga', quantity: '2 colheres de sopa' },
      { ingredientId: 'oregano', quantity: 'a gosto' },
      { ingredientId: 'queijo', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Misture manteiga, alho amassado e orégano.',
      'Passe a pasta nas fatias de pão.',
      'Doure na frigideira ou no forno; acrescente queijo se quiser.',
    ],
    nutrition: { calories: 320, carbs: 30, protein: 8, fat: 18, sugar: 2 },
    tags: ['acompanhamento', 'rápido', 'lanche', 'vegetariano'],
  },
  {
    id: 'atum-com-arroz',
    title: 'Arroz com atum',
    description: 'Prato de armário: atum em lata + arroz do dia.',
    servings: 2,
    prepTimeMinutes: 5,
    cookTimeMinutes: 10,
    ingredients: [
      { ingredientId: 'arroz', quantity: '2 xícaras (cozido)' },
      { ingredientId: 'atum', quantity: '1 lata' },
      { ingredientId: 'cebola', quantity: '1/2 unidade' },
      { ingredientId: 'milho', quantity: '1/2 xícara', optional: true },
      { ingredientId: 'azeite', quantity: '1 colher de sopa' },
      { ingredientId: 'tempero-verde', quantity: 'a gosto', optional: true },
      { ingredientId: 'sal', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Refogue a cebola no azeite.',
      'Adicione o atum escorrido e o milho.',
      'Misture o arroz e aqueça bem.',
      'Finalize com tempero verde.',
    ],
    nutrition: { calories: 360, carbs: 42, protein: 22, fat: 10, sugar: 2 },
    tags: ['almoço', 'rápido', 'armário'],
  },
  {
    id: 'abobrinha-refogada',
    title: 'Abobrinha refogada',
    description: 'Acompanhamento leve e rápido para carne ou frango.',
    servings: 2,
    prepTimeMinutes: 8,
    cookTimeMinutes: 12,
    ingredients: [
      { ingredientId: 'abobrinha', quantity: '2 unidades' },
      { ingredientId: 'alho', quantity: '2 dentes' },
      { ingredientId: 'azeite', quantity: '1 colher de sopa' },
      { ingredientId: 'oregano', quantity: 'a gosto' },
      { ingredientId: 'sal', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Corte a abobrinha em meia-lua.',
      'Refogue o alho no azeite e adicione a abobrinha.',
      'Tempere com sal e orégano até ficar macia.',
    ],
    nutrition: { calories: 110, carbs: 8, protein: 3, fat: 7, sugar: 4 },
    tags: ['acompanhamento', 'leve', 'vegetariano', 'vegano'],
  },
  {
    id: 'brigadeiro-panela',
    title: 'Brigadeiro de panela',
    description: 'Doce brasileiro clássico — mais específico, mas sempre bem-vindo.',
    servings: 8,
    prepTimeMinutes: 5,
    cookTimeMinutes: 15,
    ingredients: [
      { ingredientId: 'leite-condensado', quantity: '1 lata' },
      { ingredientId: 'chocolate-po', quantity: '3 colheres de sopa' },
      { ingredientId: 'manteiga', quantity: '1 colher de sopa' },
    ],
    steps: [
      'Misture tudo em fogo baixo.',
      'Mexa sem parar até desgrudar do fundo.',
      'Deixe amornar e enrole ou coma de colher.',
    ],
    nutrition: { calories: 140, carbs: 22, protein: 3, fat: 5, sugar: 20 },
    tags: ['doce', 'brasileira', 'específico', 'vegetariano'],
  },
  {
    id: 'ovos-a-cacerola',
    title: 'Ovos à caçarola',
    description: 'Ovos no forno ou frigideira com molho e queijo.',
    servings: 2,
    prepTimeMinutes: 8,
    cookTimeMinutes: 12,
    ingredients: [
      { ingredientId: 'ovo', quantity: '4 unidades' },
      { ingredientId: 'molho-tomate', quantity: '1 xícara' },
      { ingredientId: 'queijo', quantity: '50 g' },
      { ingredientId: 'oregano', quantity: 'a gosto' },
      { ingredientId: 'azeite', quantity: '1 colher de sopa', optional: true },
      { ingredientId: 'sal', quantity: 'a gosto', optional: true },
    ],
    steps: [
      'Aqueça o molho de tomate com orégano em uma frigideira.',
      'Faça covinhas e quebre os ovos.',
      'Cubra com queijo e tape até a clara firmar.',
      'Sirva com pão.',
    ],
    nutrition: { calories: 340, carbs: 10, protein: 22, fat: 22, sugar: 5 },
    tags: ['jantar', 'rápido', 'proteína', 'vegetariano'],
  },
]

export default class MainSeeder extends BaseSeeder {
  async run() {
    await db.transaction(async (trx) => {
      for (const category of categories) {
        await IngredientCategory.updateOrCreate({ id: category.id }, category, { client: trx })
      }

      for (const family of families) {
        await IngredientFamily.updateOrCreate({ id: family.id }, family, { client: trx })
      }

      for (const ingredient of ingredients) {
        await Ingredient.updateOrCreate(
          { id: ingredient.id },
          {
            id: ingredient.id,
            name: ingredient.name,
            categoryId: ingredient.categoryId,
            familyId: ingredient.familyId ?? null,
            aliases: ingredient.aliases ?? null,
          },
          { client: trx }
        )
      }

      // Clear obsolete tempero family membership if leftover from older seeds
      await Ingredient.query({ client: trx })
        .where('family_id', 'tempero')
        .update({ familyId: null })

      for (const recipe of recipes) {
        await Recipe.updateOrCreate(
          { id: recipe.id },
          {
            id: recipe.id,
            title: recipe.title,
            description: recipe.description,
            servings: recipe.servings,
            prepTimeMinutes: recipe.prepTimeMinutes,
            cookTimeMinutes: recipe.cookTimeMinutes,
            steps: recipe.steps,
            tags: recipe.tags,
            nutrition: recipe.nutrition,
          },
          { client: trx }
        )

        await RecipeIngredient.query({ client: trx }).where('recipe_id', recipe.id).delete()

        await RecipeIngredient.createMany(
          recipe.ingredients.map((item, index) => ({
            recipeId: recipe.id,
            ingredientRef: item.ingredientId,
            quantity: item.quantity,
            optional: Boolean(item.optional),
            sortOrder: index,
          })),
          { client: trx }
        )
      }
    })
  }
}
