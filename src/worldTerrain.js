import * as THREE from 'three'

function naturalTerrainHeight(x, z) {
  const rolling = Math.sin(x * 0.16 + z * 0.08) * 0.32 + Math.cos(z * 0.17 - x * 0.06) * 0.24
  const climb = Math.max(0, -z) * 0.055
  const ridges = [
    [-27, -43, 13, 17, 15],
    [31, -53, 18, 22, 18],
    [-52, -82, 27, 24, 21],
    [59, -91, 24, 29, 22],
  ].reduce((height, [peakX, peakZ, width, depth, peakHeight]) => {
    const distance = ((x - peakX) / width) ** 2 + ((z - peakZ) / depth) ** 2
    return height + peakHeight * Math.exp(-distance * 1.05)
  }, 0)

  return rolling + climb + ridges
}

const observatoryFoundationHeight = naturalTerrainHeight(0, -51)

export function terrainHeight(x, z) {
  const distance = Math.max(Math.abs(x) / 9.3, Math.abs(z + 51) / 9.2)
  const flattening = 1 - THREE.MathUtils.smoothstep(distance, 1, 1.35)
  return THREE.MathUtils.lerp(naturalTerrainHeight(x, z), observatoryFoundationHeight, flattening)
}

export function createSkyGeometry(theme = 'light') {
  const radius = 150
  const geometry = new THREE.SphereGeometry(radius, 36, 20)
  const positions = geometry.attributes.position
  const colors = []
  const night = theme === 'dark'
  const zenith = new THREE.Color(night ? '#10182d' : '#a5b4b5')
  const horizon = new THREE.Color(night ? '#394158' : '#dfc29a')

  for (let index = 0; index < positions.count; index += 1) {
    const height = Math.abs(positions.getY(index) / radius)
    const color = zenith.clone().lerp(horizon, 1 - THREE.MathUtils.smoothstep(height, 0.04, 0.84))
    colors.push(color.r, color.g, color.b)
  }

  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  return geometry
}

export function createStarfieldGeometry() {
  const positions = []
  let seed = 0x5eed
  const random = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296
    return seed / 4294967296
  }

  for (let index = 0; index < 900; index += 1) {
    positions.push((random() - 0.5) * 280, 20 + random() * 105, -120 + random() * 240)
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  return geometry
}

export function createTerrainGeometry(theme = 'light') {
  const width = 180
  const depth = 130
  const xSegments = 150
  const zSegments = 110
  const positions = []
  const colors = []
  const indices = []
  const night = theme === 'dark'
  const grass = new THREE.Color(night ? '#29383f' : '#68735f')
  const stone = new THREE.Color(night ? '#4a5360' : '#777367')
  const sunlitEarth = new THREE.Color(night ? '#46505c' : '#9d805e')

  for (let zIndex = 0; zIndex <= zSegments; zIndex += 1) {
    const z = 25 - (zIndex / zSegments) * depth
    for (let xIndex = 0; xIndex <= xSegments; xIndex += 1) {
      const x = -width / 2 + (xIndex / xSegments) * width
      const height = terrainHeight(x, z)
      const slopeX = terrainHeight(x + 0.5, z) - height
      const slopeZ = terrainHeight(x, z + 0.5) - height
      const slope = Math.hypot(slopeX, slopeZ)
      const rockFactor = Math.min(1, THREE.MathUtils.smoothstep(height, 5, 16) * 0.4 + THREE.MathUtils.smoothstep(slope, 0.12, 0.8) * 0.75)
      const color = grass.clone().lerp(stone, rockFactor)
      color.lerp(sunlitEarth, THREE.MathUtils.smoothstep(height, 8, 21) * 0.35)
      color.multiplyScalar(1 + Math.sin(x * 1.3 + z * 0.7) * Math.cos(z * 1.1 - x * 0.5) * 0.035)
      positions.push(x, height, z)
      colors.push(color.r, color.g, color.b)
    }
  }

  for (let zIndex = 0; zIndex < zSegments; zIndex += 1) {
    for (let xIndex = 0; xIndex < xSegments; xIndex += 1) {
      const a = zIndex * (xSegments + 1) + xIndex
      const b = a + xSegments + 1
      indices.push(a, a + 1, b, a + 1, b + 1, b)
    }
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

export function createTrailGeometry() {
  const segments = 120
  const positions = []
  const indices = []
  for (let index = 0; index <= segments; index += 1) {
    const progress = index / segments
    const z = 6 - progress * 48
    const halfWidth = 2

    for (const side of [-1, 1]) {
      const trailX = halfWidth * side
      const trailZ = z
      positions.push(trailX, terrainHeight(trailX, trailZ) + 0.055, trailZ)
    }
  }

  for (let index = 0; index < segments; index += 1) {
    const a = index * 2
    indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

export function createMountainRangeGeometry(seed, height, width, depth) {
  const xSegments = 180
  const zSegments = 14
  const positions = []
  const indices = []
  const peaks = Array.from({ length: 13 }, (_, index) => {
    const position = -0.94 + index * 0.155 + Math.sin(seed + index * 1.9) * 0.035
    const peak = 0.55 + ((Math.sin(seed * 1.7 + index * 2.3) + 1) / 2) * 0.55
    const spread = 0.045 + ((Math.cos(seed + index * 1.3) + 1) / 2) * 0.045
    return { position, peak, spread }
  })

  for (let zIndex = 0; zIndex <= zSegments; zIndex += 1) {
    const depthFade = 1 - Math.abs(zIndex / zSegments - 0.5) * 0.7
    for (let xIndex = 0; xIndex <= xSegments; xIndex += 1) {
      const normalizedX = xIndex / xSegments * 2 - 1
      const ridge = peaks.reduce((maximum, peak) => {
        const distance = (normalizedX - peak.position) / peak.spread
        const shape = Math.max(0, 1 - Math.abs(distance)) ** 1.2
        return Math.max(maximum, shape * peak.peak)
      }, 0)
      const x = normalizedX * width / 2
      const z = (zIndex / zSegments - 0.5) * depth
      const roughness = Math.sin(normalizedX * 47 + seed) * Math.cos(zIndex * 1.7 + seed) * height * 0.012
      positions.push(x, height + ridge * height * depthFade + roughness, z)
    }
  }

  for (let zIndex = 0; zIndex < zSegments; zIndex += 1) {
    for (let xIndex = 0; xIndex < xSegments; xIndex += 1) {
      const a = zIndex * (xSegments + 1) + xIndex
      const b = a + xSegments + 1
      indices.push(a, b, a + 1, a + 1, b, b + 1)
    }
  }

  const topVertexCount = positions.length / 3
  const topIndices = indices.slice()
  const baseY = 0
  for (let index = 0; index < topVertexCount; index += 1) {
    positions.push(positions[index * 3], baseY, positions[index * 3 + 2])
  }

  for (let index = 0; index < topIndices.length; index += 3) {
    indices.push(
      topVertexCount + topIndices[index],
      topVertexCount + topIndices[index + 2],
      topVertexCount + topIndices[index + 1],
    )
  }

  const addWall = (topA, topB, reverse = false) => {
    const vertex = (source, y) => {
      const offset = source * 3
      const index = positions.length / 3
      positions.push(positions[offset], y, positions[offset + 2])
      return index
    }
    const topStart = vertex(topA, positions[topA * 3 + 1])
    const topEnd = vertex(topB, positions[topB * 3 + 1])
    const baseStart = vertex(topA, baseY)
    const baseEnd = vertex(topB, baseY)
    if (reverse) {
      indices.push(topStart, baseStart, topEnd, topEnd, baseStart, baseEnd)
    } else {
      indices.push(topStart, topEnd, baseStart, topEnd, baseEnd, baseStart)
    }
  }

  for (let xIndex = 0; xIndex < xSegments; xIndex += 1) {
    addWall(xIndex, xIndex + 1)
    const backRow = zSegments * (xSegments + 1)
    addWall(backRow + xIndex + 1, backRow + xIndex, true)
  }
  for (let zIndex = 0; zIndex < zSegments; zIndex += 1) {
    const row = zIndex * (xSegments + 1)
    const nextRow = row + xSegments + 1
    addWall(nextRow, row, true)
    addWall(row + xSegments, nextRow + xSegments)
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}
