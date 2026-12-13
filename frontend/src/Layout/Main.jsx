import { useLayoutEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Navigation from '../components/common/Navigation'
import Footer from '../components/common/Footer'

const revealSelector = [
  'main > section',
  'main > article',
  'main > section .section-heading',
  'main > section .about-grid',
  'main > section .skill-grid > div',
  'main > section .project-card',
  'main > section .project-invitation',
  'main > section .portfolio-heading',
  'main > section .portfolio-tools',
  'main > section .results-caption',
  'main > section .search-empty',
  'main > section .contact-grid > *',
  'main > section .blog-heading',
  'main > section .journal-toolbar',
  'main > section .blog-post-card',
  'main > section .blog-empty',
  'main > section .journal-bottom',
  'main > article .case-header',
  'main > article .case-facts',
  'main > article .case-visual',
  'main > article .case-workflow',
  'main > article .case-section',
  'main > article .case-supporting',
  'main > article .case-evidence',
  'main > article .case-next',
].join(', ')

function ScrollRevealObserver() {
  useLayoutEffect(() => {
    const main = document.getElementById('content')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!main || reducedMotion || !('IntersectionObserver' in window)) return

    const page = document.documentElement
    page.classList.add('has-scroll-reveal')
    const observed = new WeakSet()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
    )

    const observeElements = (root) => {
      if (root.nodeType !== Node.ELEMENT_NODE) return
      const elements = []
      if (root.matches(revealSelector)) elements.push(root)
      elements.push(...root.querySelectorAll(revealSelector))

      elements.forEach((element) => {
        element.classList.add('scroll-reveal')
        const siblings = [...element.parentElement.children].filter((sibling) =>
          sibling.matches(revealSelector),
        )
        const siblingIndex = Math.max(0, siblings.indexOf(element))
        element.style.setProperty(
          '--reveal-delay',
          `${Math.min(siblingIndex, 3) * 85}ms`,
        )
        if (!observed.has(element)) {
          observed.add(element)
          observer.observe(element)
        }
      })
    }

    observeElements(main)
    const mutations = new MutationObserver((records) => {
      records.forEach((record) =>
        record.addedNodes.forEach(observeElements),
      )
    })
    mutations.observe(main, { childList: true, subtree: true })

    return () => {
      mutations.disconnect()
      observer.disconnect()
      main.querySelectorAll('.scroll-reveal').forEach((element) =>
        {
          element.classList.remove('scroll-reveal', 'is-revealed')
          element.style.removeProperty('--reveal-delay')
        },
      )
      page.classList.remove('has-scroll-reveal')
    }
  }, [])

  return null
}

export default function Main() {
  return (
    <>
      <ScrollRevealObserver />
      <Navigation />
      <main id="content">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
