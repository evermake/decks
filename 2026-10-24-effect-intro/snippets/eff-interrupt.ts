import { Context, Effect } from 'effect'

type User = { name: string }
type UserError = 'NoBase' | 'Network' | 'NotOk' | 'Decode'
type Effect<A, E = never, R = never> = Effect.Effect<A, E, R>
declare const jsonEffect: (r: Response) => Effect<unknown, 'Decode'>

interface Network {
  fetch: (url: string) => Effect<Response, 'Network'>
}
const Network = Context.Service<Network>('app/Network')

interface Env {
  get: (name: string) => Effect<string | undefined>
}
const Env = Context.Service<Env>('app/Env')

{
// #region abort-user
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
// #endregion abort-user
}

{
// #region abort-net-0
const realNetwork: Network = {
  fetch: url => Effect.tryPromise({
    try: () => fetch(url),
    catch: () => 'Network',
  }),
}
// #endregion abort-net-0
}

{
// #region abort-net-1
const realNetwork: Network = {
  fetch: url => Effect.tryPromise({
    try: signal => fetch(url, { signal }),
    //   └── рантайм сам вызовет abort()
    catch: () => 'Network',
  }),
}
// #endregion abort-net-1
}

declare const fetchUserEffect: (id: string) => Effect<User, UserError, Env | Network>

{
// #region use-1
import { Effect } from 'effect'

const withTimeout = Effect.timeout(
  fetchUserEffect('admin'),
  '2 seconds',
)
// #endregion use-1
}

{
// #region use-2
import { Effect } from 'effect'

const withTimeout = Effect.timeout(
  fetchUserEffect('admin'),
  '2 seconds',
)

const fastest = Effect.race(
  fetchUserEffect('bob'),
  fetchUserEffect('alice'),
)
// #endregion use-2
}

{
// #region use-3
import { Effect } from 'effect'

const withTimeout = Effect.timeout(
  fetchUserEffect('admin'),
  '2 seconds',
)

const fastest = Effect.race(
  fetchUserEffect('bob'),
  fetchUserEffect('alice'),
)

const users = Effect.all(
  [
    fetchUserEffect('bob'),
    fetchUserEffect('alice'),
    fetchUserEffect('vlad'),
  ],
  { concurrency: 'unbounded' },
)
// #endregion use-3
}
