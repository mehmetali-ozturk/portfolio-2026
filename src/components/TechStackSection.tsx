import { useEffect, useRef, useState } from 'react'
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

function seedNodes(width: number, height: number) {
  const nodes: TechNode[] = []

  techStack.forEach((item, index) => {
    let node = createRandomNode(item, width, height, index)

    for (let attempt = 0; attempt < 100; attempt += 1) {
      const isOverlapping = nodes.some((placedNode) => {
        const dx = node.x - placedNode.x
        const dy = node.y - placedNode.y
        const distance = Math.hypot(dx, dy)

        return distance < node.radius + placedNode.radius + 12
      })

      if (!isOverlapping) {
        break
      }

      node = createRandomNode(item, width, height, index)
    }

    nodes.push(node)
  })

  return nodes
}

function TechStackSection() {
  const { ref, isVisible } = useInView<HTMLElement>()
  const clusterRef = useRef<HTMLDivElement | null>(null)
  const frameRef = useRef(0)
  const boundsRef = useRef({ width: 0, height: 0 })
  const nodesRef = useRef<TechNode[]>([])
  const hoveredIdRef = useRef<string | null>(null)

  const [nodes, setNodes] = useState<TechNode[]>([])
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  useEffect(() => {
    const cluster = clusterRef.current

    if (!cluster) {
      return
    }

    const syncBounds = () => {
      const rect = cluster.getBoundingClientRect()
      const width = Math.max(rect.width, NODE_RADIUS * 2 + 8)
      const height = Math.max(rect.height, NODE_RADIUS * 2 + 8)

      boundsRef.current = {
        width,
        height,
      }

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

    const resizeObserver = new ResizeObserver(() => {
      syncBounds()
    })

    resizeObserver.observe(cluster)

    const loop = () => {
      const { width, height } = boundsRef.current

      if (width > 0 && height > 0 && nodesRef.current.length > 0) {
        const activeNodes = nodesRef.current.map((node) => ({ ...node }))

        for (const node of activeNodes) {
          if (hoveredIdRef.current === node.id) {
            continue
          }

          node.x += node.vx
          node.y += node.vy

          if (node.x - node.radius <= 0) {
            node.x = node.radius
            node.vx *= -1
          } else if (node.x + node.radius >= width) {
            node.x = width - node.radius
            node.vx *= -1
          }

          if (node.y - node.radius <= 0) {
            node.y = node.radius
            node.vy *= -1
          } else if (node.y + node.radius >= height) {
            node.y = height - node.radius
            node.vy *= -1
          }
        }

        for (let leftIndex = 0; leftIndex < activeNodes.length; leftIndex += 1) {
          for (
            let rightIndex = leftIndex + 1;
            rightIndex < activeNodes.length;
            rightIndex += 1
          ) {
            const leftNode = activeNodes[leftIndex]
            const rightNode = activeNodes[rightIndex]
            const dx = rightNode.x - leftNode.x
            const dy = rightNode.y - leftNode.y
            const distance = Math.hypot(dx, dy)
            const minDistance = leftNode.radius + rightNode.radius

            if (distance >= minDistance || distance === 0) {
              continue
            }

            const nx = dx / distance
            const ny = dy / distance
            const overlap = (minDistance - distance) * 0.5

            if (hoveredIdRef.current !== leftNode.id) {
              leftNode.x -= nx * overlap
              leftNode.y -= ny * overlap
            }

            if (hoveredIdRef.current !== rightNode.id) {
              rightNode.x += nx * overlap
              rightNode.y += ny * overlap
            }

            const prevVx = leftNode.vx
            const prevVy = leftNode.vy

            if (hoveredIdRef.current !== leftNode.id) {
              leftNode.vx = rightNode.vx
              leftNode.vy = rightNode.vy
            }

            if (hoveredIdRef.current !== rightNode.id) {
              rightNode.vx = prevVx
              rightNode.vy = prevVy
            }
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
    }
  }, [])

  const setHoverState = (id: string | null) => {
    hoveredIdRef.current = id
    setHoveredId(id)
  }

  return (
    <section
      id="tech-stack"
      ref={ref}
      className={`${styles.section} reveal-up ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="section-shell">
        <header className={styles.head}>
          <p>Technologies I Use</p>
          <h2>Tools orbiting every product I build.</h2>
        </header>

        <div ref={clusterRef} className={`${styles.cluster} glass-card`}>
          {nodes.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`${styles.techNode} ${hoveredId === item.id ? styles.paused : ''}`}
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
