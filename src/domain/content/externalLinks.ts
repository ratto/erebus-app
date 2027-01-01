/** Official wiki of Daemon Editora, cited by the Daemon License credits. */
export const DAEMON_WIKI_URL = 'https://wiki.daemon.com.br'

/** Public GitHub repositories of the project. */
export const REPOSITORIES: readonly Readonly<{ name: string; url: string }>[] = [
  'erebus-project',
  'erebus-app',
  'erebus-api',
  'erebus-engine',
].map((name) => ({ name, url: `https://github.com/ratto/${name}` }))
