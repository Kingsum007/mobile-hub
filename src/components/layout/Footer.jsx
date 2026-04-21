import { useState } from 'react'

export default function Footer() {
  const [copied, setCopied] = useState(false)

  const onCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const emailHref = `mailto:?subject=Mobile Hub Client Preview&body=${encodeURIComponent(
    `Hi,\n\nHere is the Mobile Hub preview link:\n${window.location.href}\n\nThanks.`,
  )}`

  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <div className="footer-intro">
          <p className="footer-title">Mobile Hub Client Preview</p>
          <p>
            Ready to share with stakeholders: responsive catalog, compare board,
            favorites flow, and SEO-ready page structure.
          </p>
        </div>

        <div className="footer-actions">
          <button type="button" className="btn btn-primary" onClick={onCopyLink}>
            {copied ? 'Link copied' : 'Copy demo link'}
          </button>
          <a className="btn btn-ghost" href={emailHref}>
            Share by email
          </a>
        </div>
      </div>
    </footer>
  )
}
