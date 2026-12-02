---
transition: slide-up
clicks: 2
---

<PainsOfTs
  title="typescript"
  :blurred="[[0,0,0,1],[0,0,0,1],[0,0,0,0]]"
  :colors="[['green','yellow','red','gray'],['green','yellow','yellow','gray'],['green','yellow','yellow','red']]"
/>

---
transition: slide-down
---

### Composition: «универсальный» retry

<div class="split">
<div class="points">
<div v-click="1" class="point">
  <b>Error Handling</b>
  А если <code>fn</code> не бросает исключение, а возвращает <code>Result</code>?
</div>
<div v-click="2" class="point">
  <b>Interruptions</b>
  Как отменить попытку, которая уже запустилась?
</div>
<div v-click="3" class="point">
  <b>Dependency Injection</b>
  Хочу логировать попытки. Откуда взять логгер?
</div>
<div v-click="4" class="point is-red">
  <b>Composition</b>
  Общего ответа нет — поэтому retry у каждого свой
</div>
</div>
<div>

````md magic-move {at:1, duration:450}
<<< @/snippets/pain-composition.ts#retry {all|11-14|9|3-6}
<<< @/snippets/pain-composition.ts#wheels
````

</div>
</div>

---
transition: fade
---

<PainsOfTs
  title="typescript"
  :blurred="[[0,0,0,0]]"
  :colors="[['green','yellow','yellow','red']]"
/>

---
clicks: 1
transition: fade
---

<div class="monster" :class="{ 'is-shown': $clicks >= 1 }">
<div class="monster-before">

<<< @/snippets/fetch-user.ts#initial

</div>
<div class="monster-after">

```ts
import { setTimeout as sleep } from 'node:timers/promises'
import { SpanStatusCode, trace } from '@opentelemetry/api'
import { Result, err, ok } from 'neverthrow'

type UserError = 'NoBase' | 'Network' | 'Timeout' | 'NotOk' | 'Decode'

const tracer = trace.getTracer('users-client')

export async function fetchUser(
  deps: { config: { apiUrl?: string }, logger: Logger },
  id: string,
  { signal, timeoutMs = 5_000, retries = 3 }: {
    signal?: AbortSignal
    timeoutMs?: number
    retries?: number
  } = {},
): Promise<Result<User, UserError>> {
  return tracer.startActiveSpan(
    'fetchUser',
    { attributes: { 'user.id': id } },
    async (span): Promise<Result<User, UserError>> => {
      try {
        const base = deps.config.apiUrl
        if (!base) {
          span.setStatus({ code: SpanStatusCode.ERROR, message: 'API_URL is not set' })
          return err('NoBase')
        }

        for (let attempt = 1; ; attempt++) {
          span.setAttribute('http.request.resend_count', attempt - 1)
          const timeout = AbortSignal.timeout(timeoutMs)
          const attemptSignal = signal ? AbortSignal.any([signal, timeout]) : timeout

          let error: UserError
          try {
            const resp = await fetch(`${base}/users/${encodeURIComponent(id)}`, {
              signal: attemptSignal,
            })
            span.setAttribute('http.response.status_code', resp.status)

            if (resp.ok) {
              const json = await resp.json().catch(() => undefined)
              const parsed = UserSchema.safeParse(json)
              if (!parsed.success) {
                span.recordException(parsed.error)
                span.setStatus({ code: SpanStatusCode.ERROR, message: 'Invalid user' })
                return err('Decode')
              }
              return ok(parsed.data)
            }

            if (resp.status < 500 && resp.status !== 429) {
              span.setStatus({ code: SpanStatusCode.ERROR, message: `HTTP ${resp.status}` })
              return err('NotOk') // 4xx — повторять бессмысленно
            }
            error = 'NotOk'
          }
          catch (e) {
            if (signal?.aborted) {
              span.setStatus({ code: SpanStatusCode.ERROR, message: 'Aborted' })
              throw signal.reason // отменили снаружи — это не наша ошибка
            }
            span.recordException(e as Error)
            error = timeout.aborted ? 'Timeout' : 'Network'
          }

          if (attempt > retries) {
            span.setStatus({ code: SpanStatusCode.ERROR, message: `${error} after ${attempt} attempts` })
            return err(error)
          }

          const delay = 2 ** attempt * 100 + Math.random() * 100
          span.addEvent('retry', { attempt, delay, error })
          deps.logger.warn(`fetchUser(${id}): attempt ${attempt} failed (${error}), retry in ${delay}ms`)
          await sleep(delay, undefined, { signal })
        }
      }
      finally {
        span.end()
      }
    },
  )
}
```

</div>
</div>

<style>
.monster-before,
.monster-after {
  position: absolute;
  top: 50%;
  left: 50%;
  width: max-content;
  transition: opacity 0.3s ease;
}

/* The function we started with, at normal size. */
.monster-before {
  transform: translate(-50%, -50%);
}

/* The same function with everything bolted on. Not meant to be read —
   only to show how much code it takes. */
.monster-after {
  opacity: 0;
  transform: translate(-50%, -50%) scale(0.27);
}

.is-shown .monster-before {
  opacity: 0;
}

.is-shown .monster-after {
  opacity: 1;
}
</style>
