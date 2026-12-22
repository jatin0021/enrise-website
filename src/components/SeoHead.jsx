import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getSeoForRoute } from '../data/seoConfig'

function upsertMetaTag(attributeName, attributeValue, content) {
  let element = document.head.querySelector(`meta[${attributeName}="${attributeValue}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attributeName, attributeValue)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function upsertLinkTag(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

export default function SeoHead() {
  const { pathname } = useLocation()

  useEffect(() => {
    const seo = getSeoForRoute(pathname)

    document.title = seo.title
    upsertMetaTag('name', 'description', seo.description)
    upsertMetaTag('name', 'keywords', seo.keywords)
    upsertMetaTag('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1')
    upsertLinkTag('canonical', seo.canonical)

    upsertMetaTag('property', 'og:type', 'website')
    upsertMetaTag('property', 'og:site_name', 'Enrise Capital')
    upsertMetaTag('property', 'og:title', seo.title)
    upsertMetaTag('property', 'og:description', seo.description)
    upsertMetaTag('property', 'og:url', seo.canonical)
    upsertMetaTag('property', 'og:image', seo.ogImage)

    upsertMetaTag('name', 'twitter:card', 'summary_large_image')
    upsertMetaTag('name', 'twitter:title', seo.title)
    upsertMetaTag('name', 'twitter:description', seo.description)
    upsertMetaTag('name', 'twitter:image', seo.ogImage)

    const schemaScriptId = 'enrise-jsonld-schema'
    let scriptEl = document.getElementById(schemaScriptId)
    if (!scriptEl) {
      scriptEl = document.createElement('script')
      scriptEl.id = schemaScriptId
      scriptEl.type = 'application/ld+json'
      document.head.appendChild(scriptEl)
    }
    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': seo.schemas,
    })
  }, [pathname])

  return null
}
