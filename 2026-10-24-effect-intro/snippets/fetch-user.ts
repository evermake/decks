// #region initial
async function fetchUser(id: string): Promise<User> {
  const base = process.env.API_URL
  if (!base)
    throw 'NoBase'

  const resp = await fetch(`${base}/users/${id}`)
  if (!resp.ok)
    throw 'NotOk'

  const json = await resp.json()
  return json as User
}
// #endregion initial

// #region neverthrow-1
type UserError = 'NoBase' | 'Network' | 'NotOk' | 'Decode'

async function fetchUser(id: string): Promise<User> {
  const base = process.env.API_URL
  if (!base)
    throw 'NoBase'

  const resp = await fetch(`${base}/users/${id}`)
  if (!resp.ok)
    throw 'NotOk'

  const json = await resp.json()
  return json as User
}
// #endregion neverthrow-1

// #region neverthrow-2
import { Result } from 'neverthrow'

type UserError = 'NoBase' | 'Network' | 'NotOk' | 'Decode'

async function fetchUser(id: string): Promise<Result<User, UserError>> {
  const base = process.env.API_URL
  if (!base)
    throw 'NoBase'

  const resp = await fetch(`${base}/users/${id}`)
  if (!resp.ok)
    throw 'NotOk'

  const json = await resp.json()
  return json as User
}
// #endregion neverthrow-2

// #region neverthrow-3
import { Result, err } from 'neverthrow'

type UserError = 'NoBase' | 'Network' | 'NotOk' | 'Decode'

async function fetchUser(id: string): Promise<Result<User, UserError>> {
  const base = process.env.API_URL
  if (!base)
    return err('NoBase')

  const resp = await fetch(`${base}/users/${id}`)
  if (!resp.ok)
    return err('NotOk')

  const json = await resp.json()
  return json as User
}
// #endregion neverthrow-3

// #region neverthrow-4
import { Result, err, ok } from 'neverthrow'

type UserError = 'NoBase' | 'Network' | 'NotOk' | 'Decode'

async function fetchUser(id: string): Promise<Result<User, UserError>> {
  const base = process.env.API_URL
  if (!base)
    return err('NoBase')

  const resp = await fetch(`${base}/users/${id}`)
  if (!resp.ok)
    return err('NotOk')

  const json = await resp.json()
  return ok(json as User)
}
// #endregion neverthrow-4

// #region neverthrow-final-go
import { Result, err, ok } from 'neverthrow'

type UserError = 'NoBase' | 'Network' | 'NotOk' | 'Decode'

async function fetchUser(id: string): Promise<Result<User, UserError>> {
  const base = process.env.API_URL
  if (!base)
    return err('NoBase')

  const resp = await fetchResult(`${base}/users/${id}`)
  if (resp.isErr())
    return err('Network')

  if (!resp.value.ok)
    return err('NotOk')

  const json = await jsonResult(resp.value)
  if (json.isErr())
    return err('Decode')

  return ok(json.value as User)
}
// #endregion neverthrow-final-go

// #region neverthrow-final-monad
import { ResultAsync, err, ok, safeTry } from 'neverthrow'

type UserError = 'NoBase' | 'Network' | 'NotOk' | 'Decode'

function fetchUser(id: string): ResultAsync<User, UserError> {
  return safeTry(async function* () {
    const base = process.env.API_URL
    if (!base)
      return err('NoBase')

    const resp = yield* fetchResult(`${base}/users/${id}`)

    if (!resp.ok)
      return err('NotOk')

    const json = yield* jsonResult(resp)

    return ok(json as User)
  })
}
// #endregion neverthrow-final-monad

// #region neverthrow-vs-effect
import { err, ok, safeTry } from 'neverthrow'

const fetchResult = (url: string) => /* … */
const jsonResult = (resp: Response) => /* … */

//    ┌── (id: string) => ResultAsync<User, UserError>
//    ▼
const fetchUserResult = (id: string) => safeTry(
  async function* () {
    const base = process.env.API_URL
    if (!base)
      return err('NoBase')

    const resp = yield* fetchResult(`${base}/users/${id}`)
    if (!resp.ok)
      return err('NotOk')

    const json = yield* jsonResult(resp)

    return ok(json as User)
  }
)
// #endregion neverthrow-vs-effect
