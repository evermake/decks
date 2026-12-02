import { Effect } from 'effect'

type User = { name: string }
type Effect<A, E = never, R = never> = Effect.Effect<A, E, R>
declare const guest: User

{
// #region signatures
// Plain TS
function fetchUser(id: string): Promise<User>

// neverthrow
function fetchUserResult(id: string): ResultAsync<User, UserError>

// Effect
function fetchUserEffect(id: string): Effect<User, UserError>
// #endregion signatures
}

{
// #region ech-1
import { Effect } from 'effect'

const event = Effect.succeed('HolyJS')
//     └── Effect<string>

const response = Effect.promise(() => fetch('https://example.com'))
//     └── Effect<Response>
// #endregion ech-1
}

{
// #region ech-2
import { Effect } from 'effect'

const event = Effect.succeed('HolyJS')
//     └── Effect<string, never>

const response = Effect.promise(() => fetch('https://example.com'))
//     └── Effect<Response, never>
// #endregion ech-2
}

{
// #region ech-3
import { Effect } from 'effect'

const event = Effect.succeed('HolyJS')
//     └── Effect<string, never>

const boom = Effect.fail('BOOM')
//     └── Effect<never, 'BOOM'>

const response = Effect.promise(() => fetch('https://example.com'))
//     └── Effect<Response, never>
// #endregion ech-3
}

{
// #region ech-4
import { Effect } from 'effect'

const event = Effect.succeed('HolyJS')
//     └── Effect<string, never>

const boom = Effect.fail('BOOM')
//     └── Effect<never, 'BOOM'>

const response = Effect.tryPromise({
  try: () => fetch('https://example.com'),
  catch: () => 'Network',
})
//     └── Effect<Response, 'Network'>
// #endregion ech-4
}

{
// #region ech-run-1
import { Effect } from 'effect'

const event = Effect.succeed('HolyJS')
const boom = Effect.fail('BOOM')
const response = Effect.tryPromise({
  try: () => fetch('https://example.com'),
  catch: () => 'Network',
})

Effect.runSync(boom) // ❌ Uncaught: 'BOOM'
// #endregion ech-run-1
}

{
// #region ech-run-2
import { Effect } from 'effect'

const event = Effect.succeed('HolyJS')
const boom = Effect.fail('BOOM')
const response = Effect.tryPromise({
  try: () => fetch('https://example.com'),
  catch: () => 'Network',
})

Effect.runSync(boom)        // ❌ Uncaught: 'BOOM'
Effect.runPromise(response) // ❌ Rejected: 'Network'
// #endregion ech-run-2
}

{
// #region ech-catch-1
import { Effect } from 'effect'

const event = Effect.succeed('HolyJS')
const boom = Effect.fail('BOOM')
const response = Effect.tryPromise({
  try: () => fetch('https://example.com'),
  catch: () => 'Network',
})

const safe = Effect.catch(boom, e => Effect.succeed(`Поймали ${e}`))
//     └── Effect<string, never>
// #endregion ech-catch-1
}

{
// #region ech-catch-2
import { Effect } from 'effect'

const event = Effect.succeed('HolyJS')
const boom = Effect.fail('BOOM')
const response = Effect.tryPromise({
  try: () => fetch('https://example.com'),
  catch: () => 'Network',
})

const safe = Effect.catch(boom, e => Effect.succeed(`Поймали ${e}`))
//     └── Effect<string, never>

Effect.runPromise(safe) // 'Поймали BOOM'
// #endregion ech-catch-2
}

{
// #region fx-0
import { Effect } from 'effect'

const fetchEffect = (url: string) => Effect.promise(() => fetch(url))
const jsonEffect = (resp: Response) => Effect.promise(() => resp.json())

//    ┌── (id: string) => Effect<User>
//    ▼
const fetchUserEffect = (id: string) => Effect.gen(function* () {
  const base = process.env.API_URL
  if (!base)
    throw 'NoBase'

  const resp = yield* fetchEffect(`${base}/users/${id}`)
  if (!resp.ok)
    throw 'NotOk'

  const json = yield* jsonEffect(resp)
  return json as User
})
// #endregion fx-0
}

{
// #region fx-1
import { Effect } from 'effect'

const fetchEffect = (url: string) => Effect.promise(() => fetch(url))
const jsonEffect = (resp: Response) => Effect.promise(() => resp.json())

//    ┌── (id: string) => Effect<User, never>
//    ▼
const fetchUserEffect = (id: string) => Effect.gen(function* () {
  const base = process.env.API_URL
  if (!base)
    throw 'NoBase'

  const resp = yield* fetchEffect(`${base}/users/${id}`)
  if (!resp.ok)
    throw 'NotOk'

  const json = yield* jsonEffect(resp)
  return json as User
})
// #endregion fx-1
}

{
// #region fx-2
import { Effect } from 'effect'

const fetchEffect = (url: string) => Effect.promise(() => fetch(url))
const jsonEffect = (resp: Response) => Effect.promise(() => resp.json())

//    ┌── (id: string) => Effect<User, 'NoBase'>
//    ▼
const fetchUserEffect = (id: string) => Effect.gen(function* () {
  const base = process.env.API_URL
  if (!base)
    return yield* Effect.fail('NoBase')

  const resp = yield* fetchEffect(`${base}/users/${id}`)
  if (!resp.ok)
    throw 'NotOk'

  const json = yield* jsonEffect(resp)
  return json as User
})
// #endregion fx-2
}

{
// #region fx-3
import { Effect } from 'effect'

const fetchEffect = (url: string) => Effect.promise(() => fetch(url))
const jsonEffect = (resp: Response) => Effect.promise(() => resp.json())

//    ┌── (id: string) => Effect<User, 'NoBase' | 'NotOk'>
//    ▼
const fetchUserEffect = (id: string) => Effect.gen(function* () {
  const base = process.env.API_URL
  if (!base)
    return yield* Effect.fail('NoBase')

  const resp = yield* fetchEffect(`${base}/users/${id}`)
  if (!resp.ok)
    return yield* Effect.fail('NotOk')

  const json = yield* jsonEffect(resp)
  return json as User
})
// #endregion fx-3
}

{
// #region fx-5
import { Effect } from 'effect'

const fetchEffect = (url: string) => Effect.tryPromise({
  try: () => fetch(url),
  catch: () => 'Network',
})
const jsonEffect = (resp: Response) => Effect.tryPromise({
  try: () => resp.json(),
  catch: () => 'Decode',
})

//    ┌── (id: string) => Effect<User, 'NoBase' | 'NotOk' | 'Network' | 'Decode'>
//    ▼
const fetchUserEffect = (id: string) => Effect.gen(function* () {
  const base = process.env.API_URL
  if (!base)
    return yield* Effect.fail('NoBase')

  const resp = yield* fetchEffect(`${base}/users/${id}`)
  if (!resp.ok)
    return yield* Effect.fail('NotOk')

  const json = yield* jsonEffect(resp)
  return json as User
})
// #endregion fx-5
}

{
declare const fetchEffect: (url: string) => Effect<Response, 'Network'>
declare const jsonEffect: (r: Response) => Effect<unknown, 'Decode'>
// #region gen-vs-neverthrow
import { Effect } from 'effect'

const fetchEffect = (url: string) => /* … */
const jsonEffect = (resp: Response) => /* … */

//    ┌── (id: string) => Effect<User, UserError>
//    ▼
const fetchUserEffect = (id: string) => Effect.gen(
  function* () {
    const base = process.env.API_URL
    if (!base)
      return yield* Effect.fail('NoBase')

    const resp = yield* fetchEffect(`${base}/users/${id}`)
    if (!resp.ok)
      return yield* Effect.fail('NotOk')

    const json = yield* jsonEffect(resp)

    return json as User
  }
)
// #endregion gen-vs-neverthrow
}
