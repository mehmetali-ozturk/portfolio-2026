import { useEffect, useRef, useState, useCallback } from 'react'
import { techStack } from '../data/portfolioData'
import type { TechItem } from '../data/portfolioData'
import { useInView } from '../hooks/useInView'
import styles from './TechStackSection.module.css'

interface TechNode extends TechItem {
  id: string
  x: number
  y: number
  vx: number
  vy: number
  radius: number
}

const NODE_RADIUS = 34
const MIN_SPEED = 0.3
const MAX_SPEED = 0.6
const SHAKE_SPEED = 3.2

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min
}

function createRandomNode(item: TechItem, width: number, height: number, index: number): TechNode {
  const angle = randomBetween(0, Math.PI * 2)
  const speed = randomBetween(MIN_SPEED, MAX_SPEED)
  const safeWidth = Math.max(width, NODE_RADIUS * 2 + 4)
  const safeHeight = Math.max(height, NODE_RADIUS * 2 + 4)

  return {
    ...item,
    id: `${item.name}-${index}`,
    x: randomBetween(NODE_RADIUS, safeWidth - NODE_RADIUS),
    y: randomBetween(NODE_RADIUS, safeHeight - NODE_RADIUS),
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    radius: NODE_RADIUS,
  }
}

function seedNodes(width: number, height: number, items: TechItem[] = techStack) {
  const nodes: TechNode[] = []

  items.forEach((item, index) => {
    let node = createRandomNode(item, width, height, index)

    for (let attempt = 0; attempt < 100; attempt += 1) {
      const isOverlapping = nodes.some((placedNode) => {
        const dx = node.x - placedNode.x
        const dy = node.y - placedNode.y
        const distance = Math.hypot(dx, dy)
        return distance < node.radius + placedNode.radius + 12
      })

      if (!isOverlapping) break
      node = createRandomNode(item, width, height, index)
    }

    nodes.push(node)
  })

  return nodes
}

// Sort all nodes into a grid layout
function sortNodes(nodes: TechNode[], width: number, height: number): TechNode[] {
  const sorted = [...techStack].sort((a, b) => a.name.localeCompare(b.name))
  const cols = Math.ceil(Math.sqrt(sorted.length))
  const rows = Math.ceil(sorted.length / cols)
  const cellW = width / cols
  const cellH = height / rows

  return sorted.map((item, i) => {
    const col = i % cols
    const row = Math.floor(i / cols)
    const existing = nodes.find(n => n.name === item.name)
    return {
      ...(existing ?? createRandomNode(item, width, height, i)),
      ...item,
      id: `${item.name}-${i}`,
      vx: 0,
      vy: 0,
      x: cellW * col + cellW / 2,
      y: cellH * row + cellH / 2,
    }
  })
}

function TechStackSection() {
  const { ref, isVisible } = useInView<HTMLElement>()
  const clusterRef = useRef<HTMLDivElement | null>(null)
  const frameRef = useRef(0)
  const boundsRef = useRef({ width: 0, height: 0 })
  const nodesRef = useRef<TechNode[]>([])
  const hoveredIdRef = useRef<string | null>(null)
  const isSortedRef = useRef(false)
  const isShakingRef = useRef(false)
  const isOnScreenRef = useRef(false)
  const shakeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const [nodes, setNodes] = useState<TechNode[]>([])
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [isSorted, setIsSorted] = useState(false)
  const [isShaking, setIsShaking] = useState(false)

  useEffect(() => {
    const cluster = clusterRef.current
    if (!cluster) return

    const syncBounds = () => {
      const rect = cluster.getBoundingClientRect()
      const width = Math.max(rect.width, NODE_RADIUS * 2 + 8)
      const height = Math.max(rect.height, NODE_RADIUS * 2 + 8)
      boundsRef.current = { width, height }

      if (nodesRef.current.length !== techStack.length) {
        nodesRef.current = seedNodes(width, height)
      } else {
        nodesRef.current = nodesRef.current.map((node) => ({
          ...node,
          x: Math.min(width - node.radius, Math.max(node.radius, node.x)),
          y: Math.min(height - node.radius, Math.max(node.radius, node.y)),
        }))
      }

      setNodes(nodesRef.current.map((node) => ({ ...node })))
    }

    syncBounds()

    const resizeObserver = new ResizeObserver(() => syncBounds())
    resizeObserver.observe(cluster)

    // Skip the simulation (and its per-frame re-render) while the cluster is off screen
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isOnScreenRef.current = entry.isIntersecting
    })
    visibilityObserver.observe(cluster)

    const loop = () => {
      const { width, height } = boundsRef.current

      if (width > 0 && height > 0 && nodesRef.current.length > 0 && !isSortedRef.current && isOnScreenRef.current) {
        const activeNodes = nodesRef.current.map((node) => ({ ...node }))

        for (const node of activeNodes) {
          if (hoveredIdRef.current === node.id) continue
          node.x += node.vx
          node.y += node.vy

          if (node.x - node.radius <= 0) { node.x = node.radius; node.vx *= -1 }
          else if (node.x + node.radius >= width) { node.x = width - node.radius; node.vx *= -1 }

          if (node.y - node.radius <= 0) { node.y = node.radius; node.vy *= -1 }
          else if (node.y + node.radius >= height) { node.y = height - node.radius; node.vy *= -1 }
        }

        for (let l = 0; l < activeNodes.length; l++) {
          for (let r = l + 1; r < activeNodes.length; r++) {
            const a = activeNodes[l], b = activeNodes[r]
            const dx = b.x - a.x, dy = b.y - a.y
            const dist = Math.hypot(dx, dy)
            const minD = a.radius + b.radius
            if (dist >= minD || dist === 0) continue
            const nx = dx / dist, ny = dy / dist
            const overlap = (minD - dist) * 0.5
            if (hoveredIdRef.current !== a.id) { a.x -= nx * overlap; a.y -= ny * overlap }
            if (hoveredIdRef.current !== b.id) { b.x += nx * overlap; b.y += ny * overlap }
            const pvx = a.vx, pvy = a.vy
            if (hoveredIdRef.current !== a.id) { a.vx = b.vx; a.vy = b.vy }
            if (hoveredIdRef.current !== b.id) { b.vx = pvx; b.vy = pvy }
          }
        }

        nodesRef.current = activeNodes
        setNodes(activeNodes)
      }

      frameRef.current = requestAnimationFrame(loop)
    }

    frameRef.current = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(frameRef.current)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
    }
  }, [])

  const setHoverState = (id: string | null) => {
    hoveredIdRef.current = id
    setHoveredId(id)
  }

  const handleSort = useCallback(() => {
    const { width, height } = boundsRef.current
    const sorted = sortNodes(nodesRef.current, width, height)
    nodesRef.current = sorted
    setNodes(sorted)
    isSortedRef.current = true
    setIsSorted(true)
  }, [])

  const handleShuffle = useCallback(() => {
    // Keep positions — just burst velocities so nodes collide naturally
    nodesRef.current = nodesRef.current.map((node) => {
      const angle = randomBetween(0, Math.PI * 2)
      return { ...node, vx: Math.cos(angle) * SHAKE_SPEED, vy: Math.sin(angle) * SHAKE_SPEED }
    })

    isSortedRef.current = false
    isShakingRef.current = true
    setIsSorted(false)
    setIsShaking(true)

    // After 900ms ease velocities back to normal
    if (shakeTimerRef.current) clearTimeout(shakeTimerRef.current)
    shakeTimerRef.current = setTimeout(() => {
      nodesRef.current = nodesRef.current.map((node) => {
        const speed = randomBetween(MIN_SPEED, MAX_SPEED)
        const angle = Math.atan2(node.vy, node.vx)
        return { ...node, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed }
      })
      isShakingRef.current = false
      setIsShaking(false)
    }, 900)
  }, [])

  return (
    <section
      id="tech-stack"
      ref={ref}
      className={`${styles.section} reveal-up ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="section-shell">
        <header>
          <p className="section-eyebrow">Technologies I Use</p>
          <h2 className="section-title">Tools orbiting every product I build.</h2>
        </header>

        {/* Controls */}
        <div className={styles.controls}>
          <button
            type="button"
            className={`${styles.ctrlBtn} ${isSorted ? styles.ctrlBtnActive : ''}`}
            onClick={handleSort}
            aria-pressed={isSorted}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M1 3h12M3 7h8M5 11h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
            Sort A–Z
          </button>

          <button
            type="button"
            className={`${styles.ctrlBtn} ${isShaking ? styles.ctrlBtnShaking : ''}`}
            onClick={handleShuffle}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M1 4h2.5a3 3 0 012.4 1.2l1.2 1.6a3 3 0 002.4 1.2H11M9.5 2.5L11 4l-1.5 1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M1 10h2.5a3 3 0 002.4-1.2l.1-.1M9.5 11.5L11 10l-1.5-1.5M8 10l1 0a3 3 0 002.4-1.2L12.6 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Shuffle
          </button>
        </div>

        <div ref={clusterRef} className={`${styles.cluster} ${isShaking ? styles.clusterShaking : ''} glass-card`}>
          {nodes.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`${styles.techNode} ${hoveredId === item.id ? styles.paused : ''} ${isSorted ? styles.techNodeSorted : ''}`}
              style={{ left: `${item.x}px`, top: `${item.y}px` }}
              onMouseEnter={() => setHoverState(item.id)}
              onMouseLeave={() => setHoverState(null)}
              onFocus={() => setHoverState(item.id)}
              onBlur={() => setHoverState(null)}
              aria-label={item.name}
            >
              <span className={styles.glowRing} aria-hidden="true" />
              <i className={`${item.iconClass} ${styles.devIcon}`} aria-hidden="true" />
              <span className={styles.tooltip}>{item.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TechStackSection
