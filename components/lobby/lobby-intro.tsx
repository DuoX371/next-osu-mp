import Link from 'next/link';

const linkClass = 'text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground';

export function LobbyIntro() {
  return (
    <div className="space-y-8 border-t border-border pt-6 text-sm leading-7 text-muted-foreground">
      <section>
        <p>
          Find old osu! multiplayer matches and mp links from roughly the last six months. Search by player,
          lobby title or beatmap.
        </p>
        <p className="mt-2 flex flex-wrap gap-x-4">
          Try:
          <Link href="/?title=OWC" className={linkClass}>OWC</Link>
          <Link href="/?title=MWC" className={linkClass}>MWC</Link>
          <Link href="/?beatmapIds=1430354" className={linkClass}>beatmap 1430354</Link>
        </p>
      </section>

      <section>
        <h2 className="mb-2 font-display text-xl text-foreground">How do I find an old mp link?</h2>
        <p>
          Search for someone who was in the lobby, the start of the lobby title, or the ID of a beatmap that was
          played. Each result links to its match history page on osu!, which is the mp link.
        </p>
      </section>

      <section>
        <h2 className="mb-2 font-display text-xl text-foreground">Why is my match missing?</h2>
        <p>
          Titles and usernames match from the beginning, so search for the tournament&apos;s short name instead of a
          team name. Matches older than roughly six months, or with more than 50 maps, are not kept.{' '}
          <Link href="/about" className={linkClass}>More about what gets saved</Link>
        </p>
      </section>
    </div>
  );
}
