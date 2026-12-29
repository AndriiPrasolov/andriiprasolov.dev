if (
  process.env.HUSKY === '0' ||
  process.env.CI === 'true' ||
  process.env.NODE_ENV === 'production'
) {
  process.exit(0)
}

const { default: install } = await import('husky')
const message = install()

if (message) console.warn(message)
