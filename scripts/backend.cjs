const { spawnSync } = require('node:child_process')
const win = process.platform === 'win32'
if (require('node:fs').existsSync('.env')) process.loadEnvFile()
const result = spawnSync(win ? 'mvnw.cmd' : './mvnw', process.argv.slice(2), {
  cwd: 'backend/lalalaa-api',
  stdio: 'inherit',
  shell: win,
})
if (result.error) throw result.error
process.exitCode = result.status ?? 1
