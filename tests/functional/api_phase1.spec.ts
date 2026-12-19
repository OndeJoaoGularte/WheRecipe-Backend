import { test } from '@japa/runner'
import testUtils from '@adonisjs/core/services/test_utils'

test.group('API Fase 1 — Auth, Catálogo, Match e Despensa', (group) => {
  group.each.setup(() => testUtils.db().withGlobalTransaction())

  test('auth flow: signup normalizes email, login, profile and logout revoke token', async ({
    client,
    assert,
  }) => {
    const rawEmail = `Teste.Fase1.${Date.now()}@Example.COM`
    const normalizedEmail = rawEmail.toLowerCase()

    const signupRes = await client.post('/api/v1/auth/signup').json({
      name: 'Maria Cozinheira',
      email: rawEmail,
      password: 'password123',
    })

    signupRes.assertStatus(200)
    assert.equal(signupRes.body().data.user.email, normalizedEmail)
    const token = signupRes.body().data.token as string
    assert.isString(token)

    const unauthProfile = await client.get('/api/v1/account/profile')
    unauthProfile.assertStatus(401)

    const profileRes = await client.get('/api/v1/account/profile').bearerToken(token)
    profileRes.assertStatus(200)
    assert.equal(profileRes.body().data.email, normalizedEmail)

    const loginRes = await client.post('/api/v1/auth/login').json({
      email: rawEmail,
      password: 'password123',
    })
    loginRes.assertStatus(200)
    assert.isString(loginRes.body().data.token)

    const logoutRes = await client.post('/api/v1/account/logout').bearerToken(token)
    logoutRes.assertStatus(200)

    const revokedProfile = await client.get('/api/v1/account/profile').bearerToken(token)
    revokedProfile.assertStatus(401)
  })

  test('catalog and recipe match: lists catalog, returns 404 on unknown id and resolves families', async ({
    client,
    assert,
  }) => {
    const ingredientsRes = await client.get('/api/v1/ingredients')
    ingredientsRes.assertStatus(200)
    assert.isAbove(ingredientsRes.body().data.length, 50)

    const metaRes = await client.get('/api/v1/ingredients/meta')
    metaRes.assertStatus(200)
    assert.isAbove(metaRes.body().data.categories.length, 0)
    assert.isAbove(metaRes.body().data.families.length, 0)

    const recipesRes = await client.get('/api/v1/recipes')
    recipesRes.assertStatus(200)
    const recipes = recipesRes.body().data as Array<{ id: string; tags: string[] }>
    assert.isAbove(recipes.length, 20)
    assert.isAbove(recipes.filter((r) => r.tags.includes('vegetariano')).length, 15)
    assert.isAbove(recipes.filter((r) => r.tags.includes('vegano')).length, 5)

    const missingRecipe = await client.get('/api/v1/recipes/receita-inexistente')
    missingRecipe.assertStatus(404)

    const matchRes = await client.post('/api/v1/recipes/match').json({
      ingredientIds: ['ovo', 'queijo-mussarela', 'cebolinha'],
    })
    matchRes.assertStatus(200)
    const omelete = (
      matchRes.body().data as Array<{
        recipe: { id: string }
        isComplete: boolean
        matchRatio: number
      }>
    ).find((item) => item.recipe.id === 'omelete-simples')
    assert.exists(omelete)
    assert.isTrue(omelete!.isComplete)
    assert.equal(omelete!.matchRatio, 1)
  })

  test('pantry flow: enforces auth, validates ingredientId (422), upserts, applies updates and deletes', async ({
    client,
    assert,
  }) => {
    const unauthPantry = await client.get('/api/v1/pantry')
    unauthPantry.assertStatus(401)

    const signupRes = await client.post('/api/v1/auth/signup').json({
      name: 'João Despensa',
      email: `pantry.${Date.now()}@example.com`,
      password: 'password123',
    })
    const token = signupRes.body().data.token as string

    const invalidItem = await client
      .put('/api/v1/pantry/items')
      .bearerToken(token)
      .json({ ingredientId: 'ingrediente-que-nao-existe', quantity: '1 unidade' })
    invalidItem.assertStatus(422)

    const addOvo = await client
      .put('/api/v1/pantry/items')
      .bearerToken(token)
      .json({ ingredientId: 'ovo', quantity: '12 unidades' })
    addOvo.assertStatus(200)
    assert.deepEqual(addOvo.body().data, [{ ingredientId: 'ovo', quantity: '12 unidades' }])

    const addQueijo = await client
      .put('/api/v1/pantry/items')
      .bearerToken(token)
      .json({ ingredientId: 'queijo-mussarela', quantity: '200 g' })
    addQueijo.assertStatus(200)
    assert.lengthOf(addQueijo.body().data, 2)

    const applyRes = await client
      .post('/api/v1/pantry/apply')
      .bearerToken(token)
      .json({
        updates: [
          { ingredientId: 'ovo', quantity: '10 unidades' },
          { ingredientId: 'queijo-mussarela', quantity: null },
        ],
      })
    applyRes.assertStatus(200)
    assert.deepEqual(applyRes.body().data, [{ ingredientId: 'ovo', quantity: '10 unidades' }])

    const deleteRes = await client.delete('/api/v1/pantry/items/ovo').bearerToken(token)
    deleteRes.assertStatus(200)
    assert.deepEqual(deleteRes.body().data, [])
  })

  test('pantry rejects vague quantity and apply does not create missing items', async ({
    client,
    assert,
  }) => {
    const signupRes = await client.post('/api/v1/auth/signup').json({
      name: 'João Regras',
      email: `pantry.rules.${Date.now()}@example.com`,
      password: 'password123',
    })
    const token = signupRes.body().data.token as string

    for (const vague of ['a gosto', 'à gosto', 'a  gosto', 'sal a gosto', 'a gosto!']) {
      const vagueUpsert = await client
        .put('/api/v1/pantry/items')
        .bearerToken(token)
        .json({ ingredientId: 'ovo', quantity: vague })
      vagueUpsert.assertStatus(422)
    }

    const addBeforeVagueApply = await client
      .put('/api/v1/pantry/items')
      .bearerToken(token)
      .json({ ingredientId: 'ovo', quantity: '12 unidades' })
    addBeforeVagueApply.assertStatus(200)

    for (const vague of ['A gosto', 'à gosto', 'sal a gosto', 'a gosto!']) {
      const vagueApply = await client
        .post('/api/v1/pantry/apply')
        .bearerToken(token)
        .json({
          updates: [{ ingredientId: 'ovo', quantity: vague }],
        })
      vagueApply.assertStatus(422)
    }

    const agostoUpsert = await client
      .put('/api/v1/pantry/items')
      .bearerToken(token)
      .json({ ingredientId: 'ovo', quantity: 'agosto' })
    agostoUpsert.assertStatus(200)

    const addOvo = await client
      .put('/api/v1/pantry/items')
      .bearerToken(token)
      .json({ ingredientId: 'ovo', quantity: '12 unidades' })
    addOvo.assertStatus(200)

    const applyMissing = await client
      .post('/api/v1/pantry/apply')
      .bearerToken(token)
      .json({
        updates: [
          { ingredientId: 'ovo', quantity: '10 unidades' },
          { ingredientId: 'queijo-mussarela', quantity: '200 g' },
        ],
      })
    applyMissing.assertStatus(200)
    assert.deepEqual(applyMissing.body().data, [{ ingredientId: 'ovo', quantity: '10 unidades' }])
  })

  test('login rejects invalid credentials in Portuguese', async ({ client }) => {
    const loginRes = await client.post('/api/v1/auth/login').json({
      email: 'ninguem@example.com',
      password: 'password123',
    })
    loginRes.assertStatus(401)
    loginRes.assertBodyContains({ message: 'E-mail ou senha inválidos.' })
  })
})
