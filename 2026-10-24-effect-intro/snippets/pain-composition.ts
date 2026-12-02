// #region retry
const user = await retry(() => fetchUser('admin'), 3)

async function retry<T>(
  fn: () => Promise<T>,
  times: number,
): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn()
    }
    catch (error) {
      if (attempt === times)
        throw error
    }
  }
}
// #endregion retry

// #region wheels
import pRetry from 'p-retry'
import asyncRetry from 'async-retry'
import promiseRetry from 'promise-retry'
import axiosRetry from 'axios-retry'
import fetchRetry from 'fetch-retry'
import { backOff } from 'exponential-backoff'
import { retry } from 'ts-retry-promise'
import { retry } from 'cockatiel'
import { retry } from 'rxjs'

ky(url, { retry: 3 })
got(url, { retry: { limit: 3 } })
useQuery({ queryKey, queryFn, retry: 3 })
// #endregion wheels
