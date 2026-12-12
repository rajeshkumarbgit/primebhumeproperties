const shared = process.env.SHARED_HOST === '1'
module.exports = {
  env: { NEXT_PUBLIC_ENQUIRY_URL: shared ? '/enquiry.php' : '/api/enquiry' },
  ...(shared ? { output: 'export', trailingSlash: true } : {})
}
