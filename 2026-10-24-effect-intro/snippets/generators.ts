// #region basics-1
function* greet() {
  const name = yield 'Как тебя зовут?'
  return `Привет, ${name}!`
}
// #endregion basics-1

// #region basics-2
function* greet() {
  const name = yield 'Как тебя зовут?'
  return `Привет, ${name}!`
}

const gen = greet() // пока ничего не выполнилось
// #endregion basics-2

// #region basics-3
function* greet() {
  const name = yield 'Как тебя зовут?'
  return `Привет, ${name}!`
}

const gen = greet() // пока ничего не выполнилось

gen.next()
// { value: 'Как тебя зовут?', done: false }
// #endregion basics-3

// #region basics-4
function* greet() {
  const name = yield 'Как тебя зовут?'
  return `Привет, ${name}!`
}

const gen = greet() // пока ничего не выполнилось

gen.next()
// { value: 'Как тебя зовут?', done: false }

gen.next('Влад')
// { value: 'Привет, Влад!', done: true }
// #endregion basics-4

// #region basics-5
function* greet() {
  const name = yield 'Как тебя зовут?'
  //     └── any
  return `Привет, ${name}!`
}

const gen = greet() // пока ничего не выполнилось

gen.next()
// { value: 'Как тебя зовут?', done: false }

gen.next('Влад')
// { value: 'Привет, Влад!', done: true }
// #endregion basics-5

// #region ioc-program-1
function* greet() {
  const name = yield 'name'
  const age = yield 'age'
  return `${name}, ${age}`
}
// #endregion ioc-program-1

// #region ioc-program-2
function* greet() {
  const name = yield* ask<string>('name')
  const age = yield* ask<number>('age')
  return `${name}, ${age}`
}
// #endregion ioc-program-2

// #region ioc-program-3
function* greet() {
  const name = yield* ask<string>('name')
  //     └── string
  const age = yield* ask<number>('age')
  //     └── number
  return `${name}, ${age}`
}
// Generator<Ask<string> | Ask<number>, string>
// #endregion ioc-program-3

// #region ioc-run
function run<T>(
  gen: Generator<Ask<any>, T>,
  answers: Record<string, any>,
): T {
  let step = gen.next()
  while (!step.done)
    step = gen.next(answers[step.value.key])
  return step.value
}

run(greet(), { name: 'Влад', age: 23 })
// 'Влад, 23'
// #endregion ioc-run

// #region ioc-ask
class Ask<T> {
  constructor(readonly key: string) {}
  *[Symbol.iterator](): Generator<Ask<T>, T> {
    return yield this
  }
}
const ask = <T>(key: string) => new Ask<T>(key)
// #endregion ioc-ask
