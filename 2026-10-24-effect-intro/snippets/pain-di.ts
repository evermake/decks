// #region initial
async function fetchUser(id: string): Promise<User> {
  const base = process.env.API_URL
  const resp = await fetch(`${base}/users/${id}`)
  return await resp.json()
}
// #endregion initial

// #region arguments-1
type Context = { http: HttpClient, config: Config }

async function fetchUser(ctx: Context, id: string) {
  const base = ctx.config.apiUrl
  const resp = await ctx.http.get(`${base}/users/${id}`)
  return await resp.json()
}
// #endregion arguments-1

// #region arguments-2
type Context = { http: HttpClient, config: Config }

async function fetchUser(ctx: Context, id: string) {
  const base = ctx.config.apiUrl
  const resp = await ctx.http.get(`${base}/users/${id}`)
  return await resp.json()
}

async function getProfile(ctx: Context, id: string) {
  const user = await fetchUser(ctx, id)
  // ...
}

async function handleRequest(ctx: Context, req: Request) {
  const profile = await getProfile(ctx, req.params.id)
  // ...
}
// #endregion arguments-2

// #region globals
import { config } from './config'
import { http } from './http'

async function fetchUser(id: string) {
  const base = config.apiUrl
  const resp = await http.get(`${base}/users/${id}`)
  return await resp.json()
}

// fetchUser.test.ts
vi.mock('./http', () => ({
  http: { get: vi.fn() },
}))
// #endregion globals

// #region service-locator
async function fetchUser(container: Di, id: string) {
  const config = container.get<Config>('config')
  const http = container.get<HttpClient>('http')

  const base = config.apiUrl
  const resp = await http.get(`${base}/users/${id}`)
  return await resp.json()
}

// Error: No provider for 'http'
// #endregion service-locator

// #region decorators
@Injectable()
class UserService {
  constructor(
    @Inject(CONFIG) private config: Config,
    private http: HttpClient,
  ) {}

  async fetchUser(id: string) {
    const base = this.config.apiUrl
    const resp = await this.http.get(`${base}/users/${id}`)
    return await resp.json()
  }
}

// Nest can't resolve dependencies of the UserService (CONFIG, ?)
// #endregion decorators
