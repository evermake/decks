import { Effect } from 'effect'

type User = { name: string }
type Effect<A, E = never, R = never> = Effect.Effect<A, E, R>

{
// #region create-1
import { Effect } from 'effect'

const event = Effect.succeed('HolyJS')
// #endregion create-1
}

{
// #region create-2
import { Effect } from 'effect'

const event = Effect.succeed('HolyJS')
//     └── Effect<string>
// #endregion create-2
}

{
// #region create-3
import { Effect } from 'effect'

const event = Effect.succeed('HolyJS')
//     └── Effect<string>

const maybe = Effect.sync(() => Math.random() > 0.5)
//     └── Effect<boolean>
// #endregion create-3
}

{
// #region create-4
import { Effect } from 'effect'

const event = Effect.succeed('HolyJS')
//     └── Effect<string>

const maybe = Effect.sync(() => Math.random() > 0.5)
//     └── Effect<boolean>

const response = Effect.promise(() => fetch('https://example.com'))
//     └── Effect<Response>
// #endregion create-4
}

{
// #region create-run-1
import { Effect } from 'effect'

const event = Effect.succeed('HolyJS')
const maybe = Effect.sync(() => Math.random() > 0.5)
const response = Effect.promise(() => fetch('https://example.com'))
// #endregion create-run-1
}

{
// #region create-run-2
import { Effect } from 'effect'

const event = Effect.succeed('HolyJS')
const maybe = Effect.sync(() => Math.random() > 0.5)
const response = Effect.promise(() => fetch('https://example.com'))

Effect.runSync(event) // 'HolyJS'
// #endregion create-run-2
}

{
// #region create-run-3
import { Effect } from 'effect'

const event = Effect.succeed('HolyJS')
const maybe = Effect.sync(() => Math.random() > 0.5)
const response = Effect.promise(() => fetch('https://example.com'))

Effect.runSync(event) // 'HolyJS'
Effect.runSync(maybe) // true
// #endregion create-run-3
}

{
// #region create-run-4
import { Effect } from 'effect'

const event = Effect.succeed('HolyJS')
const maybe = Effect.sync(() => Math.random() > 0.5)
const response = Effect.promise(() => fetch('https://example.com'))

Effect.runSync(event) // 'HolyJS'
Effect.runSync(maybe) // true
Effect.runPromise(response) // Promise<Response>
// #endregion create-run-4
}

{
// #region lazy
const promise = fetch('https://example.com')
//      └── запрос уже улетел

const effect = Effect.promise(() => fetch('https://example.com'))
//      └── это просто значение
// #endregion lazy
}

{
// #region program-0
const event = Effect.succeed('HolyJS')
const maybe = Effect.sync(() => Math.random() > 0.5)

const program = () => {
  const name = event() // ???

  for (let year = 2016; year <= 2026; year++) {
    const accepted = maybe() // ???
    if (accepted)
      return `Выступаю на ${name} ${year}!`
  }

  return 'Попробую в следующем году'
}
// #endregion program-0
}

{
// #region program-1
const event = Effect.succeed('HolyJS')
const maybe = Effect.sync(() => Math.random() > 0.5)

const program = Effect.gen(function* () {
  const name = yield* event

  for (let year = 2016; year <= 2026; year++) {
    const accepted = yield* maybe
    if (accepted)
      return `Выступаю на ${name} ${year}!`
  }

  return 'Попробую в следующем году'
})
// #endregion program-1
}

{
// #region program-2
const event = Effect.succeed('HolyJS')
const maybe = Effect.sync(() => Math.random() > 0.5)

//     ┌── Effect<string>
const program = Effect.gen(function* () {
  const name = yield* event
  //     └── string     └── Effect<string>

  for (let year = 2016; year <= 2026; year++) {
    const accepted = yield* maybe
    //     └── boolean        └── Effect<boolean>
    if (accepted)
      return `Выступаю на ${name} ${year}!`
  }

  return 'Попробую в следующем году'
})
// #endregion program-2
}

{
// #region program-3
const event = Effect.succeed('HolyJS')
const maybe = Effect.sync(() => Math.random() > 0.5)

//     ┌── Effect<string>
const program = Effect.gen(function* () {
  const name = yield* event
  //     └── string     └── Effect<string>

  for (let year = 2016; year <= 2026; year++) {
    const accepted = yield* maybe
    //     └── boolean        └── Effect<boolean>
    if (accepted)
      return `Выступаю на ${name} ${year}!`
  }

  return 'Попробую в следующем году'
})

Effect.runSync(program) // 'Выступаю на HolyJS 2026!'
// #endregion program-3
}

{
// #region effectify-0
import { Effect } from 'effect'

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
// #endregion effectify-0
}

{
// #region effectify-1
import { Effect } from 'effect'

async function fetchUserEffect(id: string): Promise<User> {
  const base = process.env.API_URL
  if (!base)
    throw 'NoBase'

  const resp = await fetch(`${base}/users/${id}`)
  if (!resp.ok)
    throw 'NotOk'

  const json = await resp.json()
  return json as User
}
// #endregion effectify-1
}

{
// #region effectify-2
import { Effect } from 'effect'

const fetchUserEffect = (id: string) => Effect.gen(function* () {
  const base = process.env.API_URL
  if (!base)
    throw 'NoBase'

  const resp = yield* fetch(`${base}/users/${id}`) // ???
  if (!resp.ok)
    throw 'NotOk'

  const json = yield* resp.json() // ???
  return json as User
})
// #endregion effectify-2
}

{
// #region effectify-3
import { Effect } from 'effect'

const fetchUserEffect = (id: string) => Effect.gen(function* () {
  const base = process.env.API_URL
  if (!base)
    throw 'NoBase'

  const resp = yield* Effect.promise(() => fetch(`${base}/users/${id}`))
  if (!resp.ok)
    throw 'NotOk'

  const json = yield* Effect.promise(() => resp.json())
  return json as User
})
// #endregion effectify-3
}

{
// #region effectify-4
import { Effect } from 'effect'

const fetchEffect = (url: string) => Effect.promise(() => fetch(url))
const jsonEffect = (resp: Response) => Effect.promise(() => resp.json())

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
// #endregion effectify-4
}

{
// #region effectify-5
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
// #endregion effectify-5
}

{
declare const fetchUser: (id: string) => Effect<User>
// #region compose-1
import { Effect } from 'effect'

const effect = fetchUserEffect('admin')
// #endregion compose-1
}

{
declare const fetchUser: (id: string) => Effect<User>
// #region compose-2
import { Effect } from 'effect'

const effect = fetchUserEffect('admin')
const effect2 = Effect.map(effect, user => user.name)
// #endregion compose-2
}

{
declare const fetchUser: (id: string) => Effect<User>
// #region compose-3
import { Effect } from 'effect'

const effect = fetchUserEffect('admin')
const effect2 = Effect.map(effect, user => user.name)
const effect3 = Effect.retry(effect2, { times: 3 })
// #endregion compose-3
}

{
declare const fetchUser: (id: string) => Effect<User>
// #region compose-4
import { Effect } from 'effect'

const effect = fetchUserEffect('admin')
const effect2 = Effect.map(effect, user => user.name)
const effect3 = Effect.retry(effect2, { times: 3 })
const effect4 = Effect.withSpan(effect3, 'fetchUser')
// #endregion compose-4
}

{
declare const fetchUser: (id: string) => Effect<User>
// #region compose-4-data-first
import { Effect } from 'effect'

const effect = fetchUserEffect('admin')
const effect2 = Effect.map(effect, user => user.name)
//                         ^^^^^^
const effect3 = Effect.retry(effect2, { times: 3 })
//                           ^^^^^^^
const effect4 = Effect.withSpan(effect3, 'fetchUser')
//                              ^^^^^^^
// #endregion compose-4-data-first
}

{
declare const fetchUser: (id: string) => Effect<User>
// #region compose-4-data-last-plain
import { Effect } from 'effect'

const effect = fetchUserEffect('admin')
const effect2 = Effect.map(user => user.name)(effect)
const effect3 = Effect.retry({ times: 3 })(effect2)
const effect4 = Effect.withSpan('fetchUser')(effect3)
// #endregion compose-4-data-last-plain
}

{
declare const fetchUser: (id: string) => Effect<User>
// #region compose-4-data-last
import { Effect } from 'effect'

const effect = fetchUserEffect('admin')
const effect2 = Effect.map(user => user.name)(effect)
//                                            ^^^^^^
const effect3 = Effect.retry({ times: 3 })(effect2)
//                                         ^^^^^^^
const effect4 = Effect.withSpan('fetchUser')(effect3)
//                                           ^^^^^^^
// #endregion compose-4-data-last
}

{
declare const fetchUser: (id: string) => Effect<User>
// #region pipe-why-1
import { Effect } from 'effect'

const f = Effect.map(user => user.name)
const g = Effect.retry({ times: 3 })
const h = Effect.withSpan('fetchUser')

const effect = fetchUserEffect('admin')
const effect2 = f(effect)
const effect3 = g(effect2)
const effect4 = h(effect3)
// #endregion pipe-why-1
}

{
declare const fetchUser: (id: string) => Effect<User>
// #region pipe-why-2
import { Effect } from 'effect'

const f = Effect.map(user => user.name)
const g = Effect.retry({ times: 3 })
const h = Effect.withSpan('fetchUser')

const effect = fetchUserEffect('admin')
const effect4 = h(g(f(effect)))
// #endregion pipe-why-2
}

{
declare const fetchUser: (id: string) => Effect<User>
// #region compose-nested
import { Effect } from 'effect'

const effect = Effect.withSpan(
  Effect.retry(
    Effect.map(
      fetchUserEffect('admin'),
      user => user.name,
    ),
    { times: 3 },
  ),
  'fetchUser',
)
// #endregion compose-nested
}

{
declare const fetchUser: (id: string) => Effect<User>
// #region compose-pipe
import { Effect } from 'effect'

const effect = fetchUserEffect('admin').pipe(
  Effect.map(user => user.name),
  Effect.retry({ times: 3 }),
  Effect.withSpan('fetchUser'),
)
// #endregion compose-pipe
}
