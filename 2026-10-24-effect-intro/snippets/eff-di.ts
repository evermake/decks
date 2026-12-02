import { Context, Effect } from 'effect'

type User = { name: string; age: number }
type UserError = 'NoBase' | 'Network' | 'NotOk' | 'Decode'
type Effect<A, E = never, R = never> = Effect.Effect<A, E, R>
declare const jsonEffect: (r: Response) => Effect<unknown, 'Decode'>
declare const fetchEffect: (url: string) => Effect<Response, 'Network'>

{
// #region problem-1
const fetchEffect = (url: string) => Effect.tryPromise({
  try: () => fetch(url),
  catch: () => 'Network',
})

//    ┌── (id: string) => Effect<User, UserError>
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
// #endregion problem-1
}

{
// #region problem-2
const fetchEffect = (url: string) => Effect.tryPromise({
  try: () => fetch(url),
  catch: () => 'Network',
})

//    ┌── (id: string) => Effect<User, UserError, never>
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
// #endregion problem-2
}

{
// #region network-1
interface Network {
  fetch: (url: string) => Effect<Response, 'Network'>
}
// #endregion network-1
}

{
// #region network-2
import { Context } from 'effect'

interface Network {
  fetch: (url: string) => Effect<Response, 'Network'>
}

const Network = Context.Service<Network>('app/Network')
// #endregion network-2
}

{
// #region env-1
import { Context } from 'effect'

interface Network {
  fetch: (url: string) => Effect<Response, 'Network'>
}

const Network = Context.Service<Network>('app/Network')

interface Env {
  get: (name: string) => Effect<string | undefined>
}

const Env = Context.Service<Env>('app/Env')
// #endregion env-1
}

{
// #region env-2
import { Context } from 'effect'

interface Network {
  fetch: (url: string) => Effect<Response, 'Network'>
}

//    ┌── Service<Network>
//    ▼
const Network = Context.Service<Network>('app/Network')

interface Env {
  get: (name: string) => Effect<string | undefined>
}

//    ┌── Service<Env>
//    ▼
const Env = Context.Service<Env>('app/Env')
// #endregion env-2
}

interface Network {
  fetch: (url: string) => Effect<Response, 'Network'>
}
const Network = Context.Service<Network>('app/Network')

interface Env {
  get: (name: string) => Effect<string | undefined>
}
const Env = Context.Service<Env>('app/Env')

{
// #region tag-0
import { Effect } from 'effect'

//    ┌── (id: string) => Effect<User, UserError, never>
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
// #endregion tag-0
}

{
// #region tag-1
import { Effect } from 'effect'
import { Env } from './services'

//    ┌── (id: string) => Effect<User, UserError, Env>
//    ▼
const fetchUserEffect = (id: string) => Effect.gen(function* () {
  const env = yield* Env

  const base = process.env.API_URL
  if (!base)
    return yield* Effect.fail('NoBase')

  const resp = yield* fetchEffect(`${base}/users/${id}`)
  if (!resp.ok)
    return yield* Effect.fail('NotOk')

  const json = yield* jsonEffect(resp)

  return json as User
})
// #endregion tag-1
}

{
// #region tag-2
import { Effect } from 'effect'
import { Env } from './services'

//    ┌── (id: string) => Effect<User, UserError, Env>
//    ▼
const fetchUserEffect = (id: string) => Effect.gen(function* () {
  const env = yield* Env

  const base = yield* env.get('API_URL')
  if (!base)
    return yield* Effect.fail('NoBase')

  const resp = yield* fetchEffect(`${base}/users/${id}`)
  if (!resp.ok)
    return yield* Effect.fail('NotOk')

  const json = yield* jsonEffect(resp)

  return json as User
})
// #endregion tag-2
}

{
// #region tag-3
import { Effect } from 'effect'
import { Env, Network } from './services'

//    ┌── (id: string) => Effect<User, UserError, Env | Network>
//    ▼
const fetchUserEffect = (id: string) => Effect.gen(function* () {
  const env = yield* Env
  const network = yield* Network

  const base = yield* env.get('API_URL')
  if (!base)
    return yield* Effect.fail('NoBase')

  const resp = yield* fetchEffect(`${base}/users/${id}`)
  if (!resp.ok)
    return yield* Effect.fail('NotOk')

  const json = yield* jsonEffect(resp)

  return json as User
})
// #endregion tag-3
}

{
// #region tag-4
import { Effect } from 'effect'
import { Env, Network } from './services'

//    ┌── (id: string) => Effect<User, UserError, Env | Network>
//    ▼
const fetchUserEffect = (id: string) => Effect.gen(function* () {
  const env = yield* Env
  const network = yield* Network

  const base = yield* env.get('API_URL')
  if (!base)
    return yield* Effect.fail('NoBase')

  const resp = yield* network.fetch(`${base}/users/${id}`)
  if (!resp.ok)
    return yield* Effect.fail('NotOk')

  const json = yield* jsonEffect(resp)

  return json as User
})
// #endregion tag-4
}

const fetchUserEffect = (id: string) => Effect.gen(function* () {
  const env = yield* Env
  const network = yield* Network

  const base = yield* env.get('API_URL')
  if (!base)
    return yield* Effect.fail('NoBase')

  const resp = yield* network.fetch(`${base}/users/${id}`)
  if (!resp.ok)
    return yield* Effect.fail('NotOk')

  const json = yield* jsonEffect(resp)

  return json as User
})

{
// #region run-0
import { Effect } from 'effect'
import { Env, Network } from './services'

//    ┌── (id: string) => Effect<User, UserError, Env | Network>
//    ▼
const fetchUserEffect = (id: string) => Effect.gen(function* () {
  // ...
})
// #endregion run-0
}

{
// #region run-1
import { Effect } from 'effect'
import { Env, Network } from './services'

//    ┌── (id: string) => Effect<User, UserError, Env | Network>
//    ▼
const fetchUserEffect = (id: string) => Effect.gen(function* () {
  // ...
})

const userInfo = (id: string) => Effect.gen(function* () {
  const user = yield* fetchUserEffect(id)
  return `${user.name}, ${user.age}`
})
// #endregion run-1
}

{
// #region run-2
import { Effect } from 'effect'
import { Env, Network } from './services'

//    ┌── (id: string) => Effect<User, UserError, Env | Network>
//    ▼
const fetchUserEffect = (id: string) => Effect.gen(function* () {
  // ...
})

//    ┌── (id: string) => Effect<string, UserError, Env | Network>
//    ▼
const userInfo = (id: string) => Effect.gen(function* () {
  const user = yield* fetchUserEffect(id)
  return `${user.name}, ${user.age}`
})
// #endregion run-2
}

{
// #region run-3
import { Effect } from 'effect'
import { Env, Network } from './services'

//    ┌── (id: string) => Effect<User, UserError, Env | Network>
//    ▼
const fetchUserEffect = (id: string) => Effect.gen(function* () {
  // ...
})

//    ┌── (id: string) => Effect<string, UserError, Env | Network>
//    ▼
const userInfo = (id: string) => Effect.gen(function* () {
  const user = yield* fetchUserEffect(id)
  return `${user.name}, ${user.age}`
})

Effect.runPromise(userInfo('42'))
//                ~~~~~~~~~~~~~~
// ❌ Type 'Env | Network' is not assignable to type 'never'
// #endregion run-3
}

{
// #region wire-0
const realEnv: Env = {
  get: name => Effect.succeed(process.env[name]),
}

const realNetwork: Network = {
  fetch: url => Effect.tryPromise({
    try: () => fetch(url),
    catch: () => 'Network',
  }),
}

const program = fetchUserEffect('42')
//    └── Effect<User, UserError, Env | Network>

Effect.runPromise(program) // ❌ Type 'Env | Network' is not assignable to type 'never'
// #endregion wire-0
}

{
// #region wire-1
const realEnv: Env = {
  get: name => Effect.succeed(process.env[name]),
}

const realNetwork: Network = {
  fetch: url => Effect.tryPromise({
    try: () => fetch(url),
    catch: () => 'Network',
  }),
}

const program = fetchUserEffect('42')
//    └── Effect<User, UserError, Env | Network>

const program2 = Effect.provideService(program, Env, realEnv)
//    └── Effect<User, UserError, Network>

Effect.runPromise(program2) // ❌ Type 'Network' is not assignable to type 'never'
// #endregion wire-1
}

{
// #region wire-2
const realEnv: Env = {
  get: name => Effect.succeed(process.env[name]),
}

const realNetwork: Network = {
  fetch: url => Effect.tryPromise({
    try: () => fetch(url),
    catch: () => 'Network',
  }),
}

const program = fetchUserEffect('42')
//    └── Effect<User, UserError, Env | Network>

const program2 = Effect.provideService(program, Env, realEnv)
//    └── Effect<User, UserError, Network>

const program3 = Effect.provideService(program2, Network, realNetwork)
//    └── Effect<User, UserError, never>

Effect.runPromise(program3) // ✅
// #endregion wire-2
}

{
// #region wire-3
const testEnv: Env = {
  get: () => Effect.succeed('http://test'),
}

const testNetwork: Network = {
  fetch: () => Effect.succeed(Response.json({ name: 'Claude', age: 1 })),
}

const program = fetchUserEffect('42')
//    └── Effect<User, UserError, Env | Network>

const program2 = Effect.provideService(program, Env, testEnv)
//    └── Effect<User, UserError, Network>

const program3 = Effect.provideService(program2, Network, testNetwork)
//    └── Effect<User, UserError, never>

Effect.runPromise(program3) // ✅
// #endregion wire-3
}
