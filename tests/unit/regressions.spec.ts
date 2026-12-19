import { test } from '@japa/runner'
import { connectionFromDatabaseUrl } from '#config/database'
import User from '#models/user'

test.group('connectionFromDatabaseUrl', () => {
  test('preserves database name when channel_binding is the first query param', ({ assert }) => {
    const conn = connectionFromDatabaseUrl(
      'postgresql://user:pass@ep-demo.neon.tech/neondb?channel_binding=require&sslmode=require'
    )

    assert.equal(conn.host, 'ep-demo.neon.tech')
    assert.equal(conn.port, 5432)
    assert.equal(conn.database, 'neondb')
    assert.isTrue(conn.ssl)
  })

  test('disables ssl for localhost urls without sslmode and honors sslmode=disable', ({
    assert,
  }) => {
    const local = connectionFromDatabaseUrl('postgresql://wherecipe:wherecipe@localhost:5432/app')
    assert.equal(local.database, 'app')
    assert.isFalse(local.ssl)

    const disabled = connectionFromDatabaseUrl(
      'postgresql://wherecipe:wherecipe@db.internal:5432/app?sslmode=disable'
    )
    assert.isFalse(disabled.ssl)
  })
})

test.group('User.initials', () => {
  test('handles extra spaces and multiple names', ({ assert }) => {
    const user = new User()
    user.fullName = '  Maria   Clara   Silva  '
    user.email = 'maria@example.com'

    assert.equal(user.initials, 'MS')
  })

  test('falls back to email when fullName is blank', ({ assert }) => {
    const user = new User()
    user.fullName = '   '
    user.email = 'joao@example.com'

    assert.equal(user.initials, 'JE')
  })
})
