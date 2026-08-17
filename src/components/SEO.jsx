import { useEffect } from 'react'

export default function SEO({ title, description, keywords, canonicalPath }) {
  useEffect(() => {
    // Base title suffix
    const baseTitle = 'Zen Multi Services'
    const fullTitle = title ? `${title} | ${baseTitle}` : `${baseTitle} | Highmast Lighting & Electrical Solutions`
    document.title = fullTitle

    // Helper to set meta attribute
    const setMetaTag = (selector, attribute, value) => {
      let element = document.querySelector(selector)
      if (!element) {
        element = document.createElement('meta')
        if (selector.startsWith('meta[name=')) {
          element.setAttribute('name', selector.match(/name="([^"]+)"/)[1])
        } else if (selector.startsWith('meta[property=')) {
          element.setAttribute('property', selector.match(/property="([^"]+)"/)[1])
        }
        document.head.appendChild(element)
      }
      element.setAttribute(attribute, value)
    }

    if (description) {
      setMetaTag('meta[name="description"]', 'content', description)
      setMetaTag('meta[property="og:description"]', 'content', description)
      setMetaTag('meta[name="twitter:description"]', 'content', description)
    }

    if (keywords) {
      setMetaTag('meta[name="keywords"]', 'content', keywords)
    }

    setMetaTag('meta[property="og:title"]', 'content', fullTitle)
    setMetaTag('meta[name="twitter:title"]', 'content', fullTitle)

    // Update canonical URL
    const domain = 'https://zenmultiservices.com'
    const currentCanonical = canonicalPath ? `${domain}${canonicalPath}` : `${domain}${window.location.pathname}`
    let canonicalElement = document.querySelector('link[rel="canonical"]')
    if (!canonicalElement) {
      canonicalElement = document.createElement('link')
      canonicalElement.setAttribute('rel', 'canonical')
      document.head.appendChild(canonicalElement)
    }
    canonicalElement.setAttribute('href', currentCanonical)

    // Scroll to top on page navigation
    window.scrollTo(0, 0)
  }, [title, description, keywords, canonicalPath])

  return null
}
