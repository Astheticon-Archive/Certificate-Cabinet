import Cabinet from './components/Cabinet.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import PinnedShelf from './components/PinnedShelf.jsx'
import { getPinnedDocs, groups, profile, resume } from './data/docs.js'

export default function App() {
  const pinnedDocs = getPinnedDocs()

  return (
    <div id="top" className="min-h-screen bg-surface-page text-text-primary">
      <Header profile={profile} groups={groups} />
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
        <Hero profile={profile} resume={resume} />
        <main>
          <PinnedShelf resume={resume} pinnedDocs={pinnedDocs} />
          <Cabinet groups={groups} />
        </main>
      </div>
    </div>
  )
}
