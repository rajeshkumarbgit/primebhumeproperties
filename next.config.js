const shared = process.env.SHARED_HOST === '1'
const basePath = shared ? '/primebhumeproperties.com' : ''
module.exports = {
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(shared ? { output: 'export', trailingSlash: true } : {})
}
