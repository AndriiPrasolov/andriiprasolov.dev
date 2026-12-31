import { Playground } from '@organisms'

import { Header } from './_components'

const Home = () => {
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-200 px-2 py-10">
        <Playground />
      </main>
    </>
  )
}

export default Home
