import { UserSchema } from '#database/schema'
import hash from '@adonisjs/core/services/hash'
import { compose } from '@adonisjs/core/helpers'
import { withAuthFinder } from '@adonisjs/auth/mixins/lucid'
import { type AccessToken, DbAccessTokensProvider } from '@adonisjs/auth/access_tokens'
import { hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import PantryItem from '#models/pantry_item'

export default class User extends compose(UserSchema, withAuthFinder(hash)) {
  static accessTokens = DbAccessTokensProvider.forModel(User, {
    expiresIn: '30 days',
  })
  declare currentAccessToken?: AccessToken

  @hasMany(() => PantryItem)
  declare pantryItems: HasMany<typeof PantryItem>

  get initials() {
    const trimmedName = this.fullName?.trim()
    const parts = trimmedName
      ? trimmedName.split(/\s+/)
      : this.email.trim().split('@').filter(Boolean)
    const first = parts[0] ?? ''
    const last = parts.length > 1 ? parts[parts.length - 1] : ''
    if (first && last) {
      return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase()
    }
    return first.slice(0, 2).toUpperCase()
  }
}
