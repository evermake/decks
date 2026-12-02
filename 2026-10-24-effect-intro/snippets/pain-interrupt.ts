// #region initial
async function fetchUser(id: string): Promise<User> {
  const resp = await fetch(`/users/${id}`)
  return await resp.json()
}
// #endregion initial

// #region race
async function fetchUser(id: string): Promise<User> {
  const resp = await fetch(`/users/${id}`)
  return await resp.json()
}

const user = await Promise.race([fetchUser('admin'), timeout(2000)])
// #endregion race

// #region signal
async function fetchUser(id: string, signal?: AbortSignal) {
  const resp = await fetch(`/users/${id}`, { signal })
  return await resp.json()
}

async function getProfile(id: string, signal?: AbortSignal) {
  const user = await fetchUser(id, signal)
  const posts = await fetchPosts(id) // ← забыли signal
  return { user, posts }
}
// #endregion signal

// #region timeout-signal
async function fetchUser(id: string, signal?: AbortSignal) {
  const resp = await fetch(`/users/${id}`, { signal })
  return await resp.json()
}

const user = await fetchUser('admin', AbortSignal.timeout(2000))
// #endregion timeout-signal

// #region all
async function fetchUser(id: string, signal?: AbortSignal) {
  const resp = await fetch(`/users/${id}`, { signal })
  return await resp.json()
}

const controller = new AbortController()

const [user, posts] = await Promise.all([
  fetchUser('admin', controller.signal),
  fetchPosts('admin', controller.signal),
]).catch((error) => {
  controller.abort() // остановить остальных
  throw error
})
// #endregion all
