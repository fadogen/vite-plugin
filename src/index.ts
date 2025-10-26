import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import type { Plugin } from 'vite'
import { sanitizeHostname } from './sanitize'

export default function fadogen(): Plugin {
  return {
    name: '@fadogen/vite-plugin',

    config() {
      const config = detectFadogenCertificates()

      if (!config) {
        return {}
      }

      return {
        server: config,
      }
    },
  }
}

function detectFadogenCertificates() {
  const projectName = path.basename(process.cwd())
  const sanitized = sanitizeHostname(projectName)

  if (!sanitized) {
    console.log(`[@fadogen/vite-plugin] Invalid project name: ${projectName}`)
    return undefined
  }

  const domain = `${sanitized}.localhost`

  const certDir = path.join(
    os.homedir(),
    'Library/Application Support/Fadogen/data/caddy/certificates/local',
    domain
  )

  const keyPath = path.join(certDir, `${domain}.key`)
  const certPath = path.join(certDir, `${domain}.crt`)

  if (!fs.existsSync(keyPath) || !fs.existsSync(certPath)) {
    console.log(`[@fadogen/vite-plugin] Certificates not found at: ${certDir}`)
    return undefined
  }

  console.log(`[@fadogen/vite-plugin] Using certificates for: ${domain}`)

  return {
    host: domain,
    https: {
      key: fs.readFileSync(keyPath),
      cert: fs.readFileSync(certPath),
    },
  }
}