import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { worldLocations } from "./worldLocations.js";
import {
  createMountainRangeGeometry,
  createSkyGeometry,
  createStarfieldGeometry,
  createTerrainGeometry,
  createTrailGeometry,
  terrainHeight,
} from "./worldTerrain.js";

function createPortalTexture(location, theme) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const context = canvas.getContext("2d");
  const background = theme === "dark" ? "#e6d9c2" : "#f5eddc";
  context.fillStyle = background;
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = "#b87943";
  context.lineWidth = 8;
  context.strokeRect(14, 14, canvas.width - 28, canvas.height - 28);
  context.textAlign = "center";
  context.fillStyle = "#7b634b";
  context.font = "500 22px monospace";
  context.fillText(`${location.number} / FIELD NOTE`, 256, 150);
  context.fillStyle = "#b87943";
  context.fillRect(181, 178, 150, 3);
  context.fillStyle = "#302d29";
  context.font = "48px Georgia, serif";
  const titleLines =
    location.title === "Selected work"
      ? ["Selected", "work"]
      : [location.title];
  titleLines.forEach((line, index) =>
    context.fillText(line, 256, 270 + index * 64),
  );
  context.fillStyle = "#7b634b";
  context.font = "500 17px monospace";
  context.fillText("WALK CLOSER TO READ", 256, 420);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createPortalBackTexture(location, theme) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const context = canvas.getContext("2d");
  const background = theme === "dark" ? "#e6d9c2" : "#f5eddc";
  context.fillStyle = background;
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = "#b87943";
  context.lineWidth = 6;
  context.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);
  context.strokeStyle = "rgba(123, 99, 75, .35)";
  context.lineWidth = 2;
  context.strokeRect(34, 34, canvas.width - 68, canvas.height - 68);
  context.textAlign = "center";
  context.fillStyle = "#7b634b";
  context.font = "500 20px monospace";
  context.fillText(`SED / FIELD NOTE ${location.number}`, 256, 113);
  context.fillStyle = "#302d29";
  context.font = "46px Georgia, serif";
  context.fillText(
    location.title === "Selected work" ? "Selected work" : location.title,
    256,
    183,
  );
  context.strokeStyle = "#b87943";
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(174, 207);
  context.lineTo(338, 207);
  context.stroke();

  context.fillStyle = "#827662";
  context.beginPath();
  context.moveTo(92, 349);
  context.lineTo(166, 282);
  context.lineTo(214, 321);
  context.lineTo(282, 255);
  context.lineTo(352, 330);
  context.lineTo(405, 292);
  context.lineTo(440, 349);
  context.closePath();
  context.fill();
  context.strokeStyle = "#b87943";
  context.lineWidth = 5;
  context.beginPath();
  context.moveTo(112, 374);
  context.bezierCurveTo(195, 335, 275, 392, 397, 356);
  context.stroke();
  context.fillStyle = "#7b634b";
  context.font = "500 17px monospace";
  context.fillText("BLESSED REDONDO  /  SOFTWARE ENGINEER", 256, 424);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createWorldSnapshotTexture(theme) {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 360;
  const context = canvas.getContext("2d");
  const night = theme === "dark";
  const sky = context.createLinearGradient(0, 0, 0, 245);
  sky.addColorStop(0, night ? "#182138" : "#c7ced0");
  sky.addColorStop(1, night ? "#555b70" : "#f2d5a9");
  context.fillStyle = sky;
  context.fillRect(0, 0, canvas.width, canvas.height);

  const celestial = context.createRadialGradient(125, 86, 5, 125, 86, 62);
  celestial.addColorStop(
    0,
    night ? "rgba(207, 220, 244, .28)" : "rgba(255, 232, 183, .44)",
  );
  celestial.addColorStop(1, "rgba(255, 255, 255, 0)");
  context.fillStyle = celestial;
  context.fillRect(48, 9, 154, 154);
  context.fillStyle = night ? "#e5e9f2" : "#fff0ce";
  context.beginPath();
  context.arc(125, 86, 15, 0, Math.PI * 2);
  context.fill();

  if (night) {
    context.fillStyle = "rgba(232, 239, 255, .8)";
    for (let index = 0; index < 54; index += 1) {
      const x = (index * 97 + 31) % canvas.width;
      const y = (index * 53 + 18) % 158;
      context.fillRect(x, y, index % 5 === 0 ? 2 : 1, index % 5 === 0 ? 2 : 1);
    }
  } else {
    context.fillStyle = "rgba(255, 246, 232, .25)";
    for (const [x, y, width] of [
      [230, 82, 92],
      [438, 104, 78],
    ]) {
      context.beginPath();
      context.ellipse(x, y, width / 2, 10, 0, 0, Math.PI * 2);
      context.ellipse(
        x - width * 0.18,
        y - 7,
        width * 0.28,
        12,
        0,
        0,
        Math.PI * 2,
      );
      context.ellipse(
        x + width * 0.18,
        y - 4,
        width * 0.3,
        13,
        0,
        0,
        Math.PI * 2,
      );
      context.fill();
    }
  }

  context.fillStyle = night ? "#414a62" : "#b6aa94";
  context.beginPath();
  context.moveTo(0, 224);
  for (const [x, y] of [
    [54, 174],
    [101, 202],
    [177, 123],
    [231, 195],
    [294, 145],
    [356, 199],
    [431, 128],
    [491, 196],
    [558, 151],
    [640, 216],
  ]) {
    context.lineTo(x, y);
  }
  context.lineTo(640, 274);
  context.lineTo(0, 274);
  context.closePath();
  context.fill();

  context.fillStyle = night ? "#30394e" : "#948d7b";
  context.beginPath();
  context.moveTo(0, 222);
  context.lineTo(0, 157);
  context.lineTo(71, 183);
  context.lineTo(129, 210);
  context.lineTo(217, 220);
  context.lineTo(283, 206);
  context.lineTo(355, 219);
  context.lineTo(433, 203);
  context.lineTo(513, 177);
  context.lineTo(578, 188);
  context.lineTo(640, 153);
  context.lineTo(640, 360);
  context.lineTo(0, 360);
  context.closePath();
  context.fill();

  context.strokeStyle = night ? "#716c6a" : "#987b5b";
  context.lineWidth = 31;
  context.lineCap = "round";
  context.beginPath();
  context.moveTo(548, 372);
  context.bezierCurveTo(504, 316, 430, 298, 383, 269);
  context.bezierCurveTo(357, 253, 348, 247, 322, 242);
  context.stroke();

  context.fillStyle = night ? "#343b4f" : "#5e594f";
  context.fillRect(245, 263, 151, 9);
  context.fillStyle = night ? "#30394a" : "#353c3b";
  context.fillRect(260, 207, 120, 55);
  context.fillStyle = night
    ? "rgba(112, 137, 176, .62)"
    : "rgba(206, 221, 212, .72)";
  context.fillRect(266, 213, 108, 43);
  context.fillStyle = night ? "#30394a" : "#353c3b";
  for (const x of [266, 292, 320, 348, 374]) context.fillRect(x, 210, 3, 48);
  context.fillRect(264, 228, 112, 3);
  context.fillStyle = night ? "#30394a" : "#353c3b";
  context.fillRect(250, 201, 140, 7);
  context.fillRect(252, 193, 136, 5);
  context.fillStyle = night ? "#d5a66f" : "#f2c984";
  context.fillRect(300, 235, 27, 21);
  context.fillStyle = night ? "#3d465d" : "#756753";
  context.fillRect(282, 256, 5, 9);
  context.fillRect(353, 256, 5, 9);

  const drawTree = (x, y, scale = 1) => {
    context.fillStyle = night ? "#202d37" : "#4d5b4b";
    context.fillRect(x - 2 * scale, y - 2 * scale, 4 * scale, 17 * scale);
    for (let layer = 0; layer < 3; layer += 1) {
      context.beginPath();
      context.moveTo(x, y - (35 - layer * 10) * scale);
      context.lineTo(x - (15 - layer * 3) * scale, y - (8 - layer * 3) * scale);
      context.lineTo(x + (15 - layer * 3) * scale, y - (8 - layer * 3) * scale);
      context.closePath();
      context.fill();
    }
  };
  drawTree(193, 257, 1.1);
  drawTree(447, 260, 1);
  drawTree(491, 276, 0.75);

  const drawMarker = (x, y) => {
    context.fillStyle = "#303638";
    context.fillRect(x - 2, y, 4, 22);
    context.fillStyle = "#f2eadc";
    context.fillRect(x - 13, y - 15, 26, 17);
    context.strokeStyle = "#b87943";
    context.lineWidth = 1;
    context.strokeRect(x - 13, y - 15, 26, 17);
  };
  drawMarker(226, 272);
  drawMarker(407, 282);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function Portal({ location, theme, onOpen }) {
  const [x, , z] = location.position;
  const ground = terrainHeight(x, z);
  const signTexture = useMemo(
    () => createPortalTexture(location, theme),
    [location, theme],
  );
  const backTexture = useMemo(
    () => createPortalBackTexture(location, theme),
    [location, theme],
  );
  useEffect(
    () => () => {
      signTexture.dispose();
      backTexture.dispose();
    },
    [backTexture, signTexture],
  );

  return (
    <group position={[x, ground, z]}>
      <mesh position={[0, 0.12, 0]} onClick={() => onOpen(location.id)}>
        <cylinderGeometry args={[0.46, 0.58, 0.24, 16]} />
        <meshStandardMaterial color="#65594b" roughness={0.92} />
      </mesh>
      <mesh position={[0, 0.53, 0]} onClick={() => onOpen(location.id)}>
        <boxGeometry args={[0.075, 0.62, 0.075]} />
        <meshStandardMaterial
          color="#353c3b"
          metalness={0.62}
          roughness={0.42}
        />
      </mesh>
      <mesh position={[0, 1.1, 0]}>
        <boxGeometry args={[1.18, 1.18, 0.09]} />
        <meshStandardMaterial color="#4b4c43" roughness={0.84} />
      </mesh>
      <mesh position={[0, 1.1, 0.07]} onClick={() => onOpen(location.id)}>
        <planeGeometry args={[1.12, 1.12]} />
        <meshBasicMaterial map={signTexture} toneMapped={false} />
      </mesh>
      <mesh
        position={[0, 1.1, -0.07]}
        rotation={[0, Math.PI, 0]}
        onClick={() => onOpen(location.id)}
      >
        <planeGeometry args={[1.12, 1.12]} />
        <meshBasicMaterial map={backTexture} toneMapped={false} />
      </mesh>
      <mesh position={[0, 1.68, 0.02]}>
        <boxGeometry args={[1.16, 0.045, 0.1]} />
        <meshStandardMaterial
          color="#b87943"
          emissive="#b87943"
          emissiveIntensity={0.22}
        />
      </mesh>
    </group>
  );
}

function constrainObservatoryMovement(fromX, fromZ, toX, toZ) {
  const left = -5.75;
  const right = 5.75;
  const wallLeft = -6.1;
  const wallRight = 6.1;
  const front = -46.85;
  const back = -54.95;
  const wallBack = -55.15;
  const doorwayHalfWidth = 1.3;
  const collisionOffset = 0.02;
  const wallSafety = 0.4;
  let x = toX;
  let z = toZ;

  const intersection = (start, end, boundary) => {
    if (start === end) return null;
    const progress = (boundary - start) / (end - start);
    return progress >= 0 && progress <= 1 ? progress : null;
  };

  for (const wallX of [left, right]) {
    const crossedSide =
      wallX < 0
        ? (fromX > wallX && toX <= wallX) ||
          (fromX < wallX && toX >= wallX) ||
          (fromX === wallX && toX < wallX)
        : (fromX < wallX && toX >= wallX) ||
          (fromX > wallX && toX <= wallX) ||
          (fromX === wallX && toX > wallX);
    if (!crossedSide) continue;
    const sideCrossing = intersection(fromX, toX, wallX);
    if (sideCrossing === null) continue;
    const crossingZ = fromZ + (toZ - fromZ) * sideCrossing;
    if (crossingZ <= front + wallSafety && crossingZ >= wallBack - wallSafety) {
      x =
        wallX < 0
          ? fromX < wallX
            ? wallX - collisionOffset
            : wallX + collisionOffset
          : fromX > wallX
            ? wallX + collisionOffset
            : wallX - collisionOffset;
    }
  }

  const crossedFront =
    (fromZ < front && toZ >= front) ||
    (fromZ > front && toZ <= front) ||
    (fromZ === front && toZ > front);
  const frontCrossing = crossedFront ? intersection(fromZ, toZ, front) : null;
  let crossesOpenDoorway = false;
  if (frontCrossing !== null) {
    const crossingX = fromX + (x - fromX) * frontCrossing;
    if (crossingX >= wallLeft && crossingX <= wallRight) {
      if (Math.abs(crossingX) > doorwayHalfWidth) {
        z = fromZ <= front ? front - collisionOffset : front + collisionOffset;
      } else {
        crossesOpenDoorway = true;
      }
    }
  }

  const crossedBack =
    (fromZ > back && toZ <= back) ||
    (fromZ < back && toZ >= back) ||
    (fromZ === back && toZ < back);
  const backCrossing = crossedBack ? intersection(fromZ, toZ, back) : null;
  if (backCrossing !== null) {
    const crossingX = fromX + (x - fromX) * backCrossing;
    if (crossingX >= wallLeft && crossingX <= wallRight) {
      z = fromZ >= back ? back + collisionOffset : back - collisionOffset;
    }
  }

  const startedInside =
    fromX > left && fromX < right && fromZ > back && fromZ < front;
  const endedInside = x > left && x < right && z > back && z < front;
  if (startedInside !== endedInside && !crossesOpenDoorway)
    return { x: fromX, z: fromZ };

  return { x, z };
}

function walkableHeight(x, z) {
  const ground = terrainHeight(x, z);
  const localZ = z + 51;
  const centeredOnStairs = Math.abs(x) <= 2.25;

  if (localZ >= -4.15 && localZ <= 4.15 && Math.abs(x) <= 5.75)
    return ground + 0.56;
  if (!centeredOnStairs) return ground;
  if (localZ <= 5.95 && localZ >= 4.15) return ground + 0.56;
  if (localZ <= 6.6 && localZ > 5.95) return ground + 0.54;
  if (localZ <= 7.8 && localZ > 6.6) return ground + 0.36;
  if (localZ <= 9 && localZ > 7.8) return ground + 0.18;
  return ground;
}

function WorldMovement({ inputRef, onNearby }) {
  const { camera, gl } = useThree();
  const keys = useRef(new Set());
  const forward = useRef(new THREE.Vector3());
  const right = useRef(new THREE.Vector3());
  const movement = useRef(new THREE.Vector3());
  const lastNearby = useRef(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (
        [
          "KeyW",
          "KeyA",
          "KeyS",
          "KeyD",
          "ArrowUp",
          "ArrowLeft",
          "ArrowDown",
          "ArrowRight",
          "ShiftLeft",
          "ShiftRight",
        ].includes(event.code)
      ) {
        keys.current.add(event.code);
        if (inputRef.current.enabled) event.preventDefault();
      }
    };
    const onKeyUp = (event) => keys.current.delete(event.code);
    const clearKeys = () => keys.current.clear();
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", clearKeys);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", clearKeys);
    };
  }, [inputRef]);

  useEffect(() => {
    const canvas = gl.domElement;
    let activePointer = null;
    let lastX = 0;
    let lastY = 0;
    let dragged = false;
    let suppressClickUntil = 0;

    const onPointerDown = (event) => {
      if (!inputRef.current.enabled || event.button !== 0) return;
      activePointer = event.pointerId;
      lastX = event.clientX;
      lastY = event.clientY;
      dragged = false;
      camera.rotation.order = "YXZ";
      canvas.setPointerCapture(event.pointerId);
    };

    const onPointerMove = (event) => {
      if (event.pointerId !== activePointer || !inputRef.current.enabled)
        return;
      const deltaX = event.clientX - lastX;
      const deltaY = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      if (Math.abs(deltaX) + Math.abs(deltaY) > 2) dragged = true;
      if (!dragged) return;
      camera.rotation.y -= deltaX * 0.004;
      camera.rotation.x = THREE.MathUtils.clamp(
        camera.rotation.x - deltaY * 0.004,
        -1.45,
        1.45,
      );
    };

    const finishPointer = (event) => {
      if (event.pointerId !== activePointer) return;
      if (dragged) suppressClickUntil = Date.now() + 250;
      activePointer = null;
      if (canvas.hasPointerCapture(event.pointerId))
        canvas.releasePointerCapture(event.pointerId);
    };

    const suppressDraggedClick = (event) => {
      if (Date.now() >= suppressClickUntil) return;
      suppressClickUntil = 0;
      event.preventDefault();
      event.stopImmediatePropagation();
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", finishPointer);
    canvas.addEventListener("pointercancel", finishPointer);
    canvas.addEventListener("click", suppressDraggedClick, true);
    return () => {
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", finishPointer);
      canvas.removeEventListener("pointercancel", finishPointer);
      canvas.removeEventListener("click", suppressDraggedClick, true);
    };
  }, [camera, gl, inputRef]);

  // The Three.js camera must be moved imperatively inside the render loop.
  // oxlint-disable react/immutability
  useFrame((_, delta) => {
    const input = inputRef.current;
    if (input.resetRequested) {
      camera.position.set(0, terrainHeight(0, 5.5) + 1.7, 5.5);
      camera.rotation.order = "YXZ";
      camera.rotation.set(0, 0, 0);
      input.resetRequested = false;
    }

    if (input.enabled) {
      const direction = movement.current.set(0, 0, 0);
      camera.getWorldDirection(forward.current);
      forward.current.y = 0;
      forward.current.normalize();
      right.current.crossVectors(forward.current, camera.up).normalize();

      const goForward =
        keys.current.has("KeyW") ||
        keys.current.has("ArrowUp") ||
        Boolean(input.forward);
      const goBackward =
        keys.current.has("KeyS") ||
        keys.current.has("ArrowDown") ||
        Boolean(input.backward);
      const goLeft =
        keys.current.has("KeyA") ||
        keys.current.has("ArrowLeft") ||
        Boolean(input.left);
      const goRight =
        keys.current.has("KeyD") ||
        keys.current.has("ArrowRight") ||
        Boolean(input.right);
      direction.addScaledVector(
        forward.current,
        Number(goForward) - Number(goBackward),
      );
      direction.addScaledVector(
        right.current,
        Number(goRight) - Number(goLeft),
      );
      if (direction.lengthSq()) {
        direction
          .normalize()
          .multiplyScalar(
            delta *
              (keys.current.has("ShiftLeft") || keys.current.has("ShiftRight")
                ? 6
                : 3.8),
          );
        const nextPosition = constrainObservatoryMovement(
          camera.position.x,
          camera.position.z,
          camera.position.x + direction.x,
          camera.position.z + direction.z,
        );
        camera.position.x = THREE.MathUtils.clamp(nextPosition.x, -22, 22);
        camera.position.z = THREE.MathUtils.clamp(nextPosition.z, -57, 8);
      }
      camera.position.y =
        walkableHeight(camera.position.x, camera.position.z) + 1.7;
    }

    let nearest = null;
    let nearestDistance = 2.8;
    for (const location of worldLocations) {
      const distance = Math.hypot(
        camera.position.x - location.position[0],
        camera.position.z - location.position[2],
      );
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearest = location.id;
      }
    }
    if (lastNearby.current !== nearest) {
      lastNearby.current = nearest;
      onNearby(nearest);
    }
  });
  // oxlint-enable react/immutability
  return null;
}

function PineTree({ x, z, scale = 1, night }) {
  const y = terrainHeight(x, z);
  const foliage = night ? ["#1d2b37", "#263744"] : ["#52614f", "#66735b"];
  return (
    <group position={[x, y, z]} scale={scale}>
      <mesh castShadow position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.12, 0.2, 1.4, 6]} />
        <meshStandardMaterial
          color={night ? "#34343d" : "#51483c"}
          roughness={1}
        />
      </mesh>
      {[0.9, 1.45, 2].map((height, index) => (
        <mesh key={height} castShadow position={[0, height, 0]}>
          <coneGeometry args={[1.15 - index * 0.2, 1.55, 12]} />
          <meshStandardMaterial
            color={foliage[index === 0 ? 0 : 1]}
            roughness={0.94}
          />
        </mesh>
      ))}
    </group>
  );
}

function CloudCluster({ position, scale = 1, night }) {
  const puffs = [
    [0, 0, 0, 8, 1.8, 3.2],
    [-5, 1.2, -0.5, 4.2, 2.8, 3.2],
    [-1.4, 2, 0.6, 5, 3.2, 3.8],
    [3.8, 1.3, -0.4, 4.6, 2.7, 3.5],
    [7, 0.4, 0.2, 3.8, 2.1, 3],
  ];

  return (
    <group position={position} scale={scale}>
      {puffs.map(([x, y, z, width, height, depth]) => (
        <mesh
          key={`${x}-${y}`}
          position={[x, y, z]}
          scale={[width, height, depth]}
        >
          <sphereGeometry args={[1, 18, 12]} />
          <meshStandardMaterial
            color={night ? "#66738a" : "#f3e8d7"}
            transparent
            opacity={night ? 0.16 : 0.28}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function MovingClouds({ night }) {
  const clouds = useRef(null);
  const elapsed = useRef(0);
  useFrame((_, delta) => {
    elapsed.current += delta;
    if (clouds.current)
      clouds.current.position.x = Math.sin(elapsed.current * 0.025) * 4;
  });
  return (
    <group ref={clouds} position={[0, 16, -50]}>
      <CloudCluster position={[-23, 0, -3]} scale={0.82} night={night} />
      <CloudCluster position={[-1, 2, 0]} scale={1} night={night} />
      <CloudCluster position={[22, 0.8, -2]} scale={0.9} night={night} />
    </group>
  );
}

function ObservatoryMonitor({ theme }) {
  const snapshot = useMemo(() => createWorldSnapshotTexture(theme), [theme]);
  useEffect(() => () => snapshot.dispose(), [snapshot]);
  return (
    <mesh position={[0, 1.91, 1.71]} rotation={[0, Math.PI, 0]}>
      <planeGeometry args={[1.82, 1.02]} />
      <meshBasicMaterial map={snapshot} toneMapped={false} />
    </mesh>
  );
}

function ObservatoryComputer({ theme, position }) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 1.38, 1.65]}>
        <boxGeometry args={[3.8, 0.15, 1.55]} />
        <meshStandardMaterial color="#655648" roughness={0.7} />
      </mesh>
      {[-1.65, 1.65].map((x) => (
        <mesh key={x} castShadow position={[x, 0.93, 1.65]}>
          <boxGeometry args={[0.12, 0.75, 1.25]} />
          <meshStandardMaterial
            color="#3c4140"
            metalness={0.48}
            roughness={0.5}
          />
        </mesh>
      ))}
      <mesh castShadow position={[0, 1.91, 1.8]}>
        <boxGeometry args={[2.06, 1.28, 0.16]} />
        <meshStandardMaterial
          color="#252c30"
          metalness={0.62}
          roughness={0.35}
        />
      </mesh>
      <mesh position={[0, 1.52, 1.8]}>
        <boxGeometry args={[0.16, 0.42, 0.14]} />
        <meshStandardMaterial color="#343a3b" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.47, 1.8]}>
        <boxGeometry args={[0.7, 0.06, 0.42]} />
        <meshStandardMaterial
          color="#343a3b"
          metalness={0.56}
          roughness={0.42}
        />
      </mesh>
      <ObservatoryMonitor theme={theme} />
      <mesh position={[0, 1.49, 1.05]}>
        <boxGeometry args={[0.82, 0.05, 0.26]} />
        <meshStandardMaterial color="#242a2d" roughness={0.5} />
      </mesh>
      {Array.from({ length: 10 }, (_, index) => (
        <mesh
          key={index}
          position={[
            -0.34 + (index % 5) * 0.17,
            1.52,
            0.98 + Math.floor(index / 5) * 0.1,
          ]}
        >
          <boxGeometry args={[0.11, 0.018, 0.045]} />
          <meshStandardMaterial color="#7c8582" roughness={0.48} />
        </mesh>
      ))}
      <mesh position={[-0.62, 1.52, 1.05]}>
        <sphereGeometry args={[0.12, 12, 8]} />
        <meshStandardMaterial color="#353c3c" roughness={0.6} />
      </mesh>
      <mesh castShadow position={[0, 0.97, -0.5]}>
        <boxGeometry args={[1.55, 0.14, 1.35]} />
        <meshStandardMaterial color="#756753" roughness={0.84} />
      </mesh>
      {[-0.58, 0.58].flatMap((x) =>
        [-0.48, 0.48].map((z) => (
          <group key={`${x}-${z}`} position={[x, 0, z - 0.5]}>
            <mesh castShadow position={[0, 0.73, 0]}>
              <boxGeometry args={[0.075, 0.34, 0.075]} />
              <meshStandardMaterial
                color="#343a3b"
                metalness={0.56}
                roughness={0.48}
              />
            </mesh>
            <mesh castShadow position={[0, 0.6, 0]}>
              <boxGeometry args={[0.18, 0.08, 0.18]} />
              <meshStandardMaterial
                color="#292f32"
                metalness={0.48}
                roughness={0.5}
              />
            </mesh>
          </group>
        )),
      )}
      <mesh castShadow position={[0, 1.58, -0.95]}>
        <boxGeometry args={[1.55, 1.25, 0.16]} />
        <meshStandardMaterial color="#756753" roughness={0.84} />
      </mesh>
    </group>
  );
}

function Observatory({ night }) {
  const ground = terrainHeight(0, -51);
  return (
    <group position={[0, ground, -51]}>
      <mesh castShadow receiveShadow position={[0, 0.095, 0]}>
        <boxGeometry args={[15, 0.69, 12]} />
        <meshStandardMaterial color="#625b50" roughness={0.94} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 0.48, 0]}>
        <boxGeometry args={[12.2, 0.16, 8.3]} />
        <meshStandardMaterial
          color="#353c3b"
          metalness={0.46}
          roughness={0.58}
        />
      </mesh>
      <mesh position={[0, 2.78, -4.15]}>
        <planeGeometry args={[12, 4.45]} />
        <meshPhysicalMaterial
          color={night ? "#667b9a" : "#c6d6d3"}
          transparent
          opacity={night ? 0.31 : 0.26}
          roughness={0.18}
          metalness={0.38}
          side={THREE.DoubleSide}
        />
      </mesh>
      {[-3.75, 3.75].map((x) => (
        <mesh key={x} position={[x, 2.78, 4.15]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[4.5, 4.45]} />
          <meshPhysicalMaterial
            color={night ? "#667b9a" : "#c6d6d3"}
            transparent
            opacity={night ? 0.31 : 0.26}
            roughness={0.18}
            metalness={0.38}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
      <mesh position={[0, 4.0, 4.15]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[3, 2.05]} />
        <meshPhysicalMaterial
          color={night ? "#667b9a" : "#c6d6d3"}
          transparent
          opacity={night ? 0.31 : 0.26}
          roughness={0.18}
          metalness={0.38}
          side={THREE.DoubleSide}
        />
      </mesh>
      {[-1.5, 1.5].map((x) => (
        <mesh key={x} castShadow position={[x, 1.78, 4.18]}>
          <boxGeometry args={[0.12, 2.44, 0.14]} />
          <meshStandardMaterial
            color="#353c3b"
            metalness={0.68}
            roughness={0.42}
          />
        </mesh>
      ))}
      <mesh castShadow position={[0, 3.02, 4.18]}>
        <boxGeometry args={[3.12, 0.12, 0.14]} />
        <meshStandardMaterial
          color="#353c3b"
          metalness={0.68}
          roughness={0.42}
        />
      </mesh>
      <mesh position={[-5.95, 2.78, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[8.3, 4.45]} />
        <meshPhysicalMaterial
          color={night ? "#667b9a" : "#c6d6d3"}
          transparent
          opacity={night ? 0.31 : 0.26}
          roughness={0.18}
          metalness={0.38}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[5.95, 2.78, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[8.3, 4.45]} />
        <meshPhysicalMaterial
          color={night ? "#667b9a" : "#c6d6d3"}
          transparent
          opacity={night ? 0.31 : 0.26}
          roughness={0.18}
          metalness={0.38}
          side={THREE.DoubleSide}
        />
      </mesh>
      {[-5.95, 5.95].map((x) =>
        [-4.15, 4.15].map((z) => (
          <mesh key={`${x}-${z}`} castShadow position={[x, 2.82, z]}>
            <boxGeometry args={[0.16, 4.65, 0.16]} />
            <meshStandardMaterial
              color="#353c3b"
              metalness={0.68}
              roughness={0.42}
            />
          </mesh>
        )),
      )}
      {[-4, -2, 2, 4].map((x) => (
        <mesh key={x} castShadow position={[x, 2.78, 4.17]}>
          <boxGeometry args={[0.065, 4.45, 0.08]} />
          <meshStandardMaterial
            color="#414746"
            metalness={0.62}
            roughness={0.44}
          />
        </mesh>
      ))}
      <mesh position={[0, 5.05, 4.17]}>
        <boxGeometry args={[12, 0.09, 0.1]} />
        <meshStandardMaterial color="#b87943" metalness={0.5} roughness={0.5} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 5.08, 0]}>
        <boxGeometry args={[12.7, 0.34, 9.8]} />
        <meshStandardMaterial
          color="#333a3a"
          metalness={0.62}
          roughness={0.48}
        />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 0.48, 5.05]}>
        <boxGeometry args={[4.5, 0.16, 1.8]} />
        <meshStandardMaterial color="#817362" roughness={0.88} />
      </mesh>
      {[
        [0.015, 0.33, 8.4],
        [0.105, 0.51, 7.2],
        [0.195, 0.69, 6],
      ].map(([y, height, z]) => (
        <mesh key={z} castShadow receiveShadow position={[0, y, z]}>
          <boxGeometry args={[4.5, height, 1.2]} />
          <meshStandardMaterial color="#756753" roughness={0.88} />
        </mesh>
      ))}
      <ObservatoryComputer
        theme={night ? "dark" : "light"}
        position={[-3.2, 0, 0]}
      />
      <pointLight
        position={[0, 3.2, 0]}
        intensity={night ? 18 : 10}
        distance={24}
        color="#f4c27e"
      />
      <pointLight
        position={[-2.2, 2.2, 1.5]}
        intensity={night ? 5 : 1.5}
        distance={6}
        color="#f4c27e"
      />
    </group>
  );
}

const walkwayLanterns = [
  [-2.9, -3],
  [2.9, -11],
  [-2.9, -19],
  [2.9, -29],
  [-2.9, -38],
  [-2.9, -46],
];

function WalkwayLantern({ x, z }) {
  const ground = terrainHeight(x, z);
  return (
    <group position={[x, ground, z]}>
      <mesh castShadow position={[0, 1.05, 0]}>
        <cylinderGeometry args={[0.055, 0.09, 2.1, 8]} />
        <meshStandardMaterial
          color="#343a3b"
          metalness={0.65}
          roughness={0.48}
        />
      </mesh>
      <mesh position={[0, 2.12, 0]}>
        <boxGeometry args={[0.3, 0.38, 0.3]} />
        <meshStandardMaterial
          color="#f4c985"
          emissive="#ffb856"
          emissiveIntensity={3.4}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[0, 2.35, 0]}>
        <boxGeometry args={[0.4, 0.07, 0.4]} />
        <meshStandardMaterial
          color="#343a3b"
          metalness={0.62}
          roughness={0.45}
        />
      </mesh>
      <pointLight
        position={[0, 2.1, 0]}
        color="#ffc77d"
        intensity={13}
        distance={15}
        decay={1.7}
      />
    </group>
  );
}

const observatoryLanterns = [
  [-8, -47],
  [8, -47],
  [-8, -55],
  [8, -55],
];

const trees = [
  [-11, -7, 1.1],
  [11, -9, 1.25],
  [-14, -17, 1.3],
  [13, -21, 1.1],
  [-12, -29, 1.15],
  [12, -33, 1.3],
  [-15, -41, 1.25],
  [14, -46, 1.1],
  [-9, 4, 0.9],
  [10, 3, 1],
  [9, -27, 0.9],
  [-11, -52, 1.15],
];

const rocks = [
  [-7, -5, 1.2],
  [8, -13, 1.4],
  [-8, -19, 1],
  [9, -25, 1.2],
  [-10, -33, 1.4],
  [8, -38, 1.1],
  [-9, -47, 1.25],
  [10, -52, 1.5],
];

function MountainEnvironment({ theme, inputRef, onNearby, onOpen }) {
  const night = theme === "dark";
  const terrain = useMemo(() => createTerrainGeometry(theme), [theme]);
  const trail = useMemo(() => createTrailGeometry(), []);
  const nearRange = useMemo(
    () => createMountainRangeGeometry(2, 13, 240, 26),
    [],
  );
  const midRange = useMemo(
    () => createMountainRangeGeometry(5, 17, 280, 32),
    [],
  );
  const farRange = useMemo(
    () => createMountainRangeGeometry(8, 22, 320, 38),
    [],
  );
  const sky = useMemo(() => createSkyGeometry(theme), [theme]);
  const stars = useMemo(() => createStarfieldGeometry(), []);

  return (
    <>
      <color attach="background" args={[night ? "#252d45" : "#dfc29a"]} />
      <fog
        attach="fog"
        args={[
          night ? "#343b53" : "#d8bd98",
          night ? 38 : 48,
          night ? 112 : 138,
        ]}
      />
      <mesh geometry={sky} renderOrder={-1}>
        <meshBasicMaterial
          vertexColors
          side={THREE.BackSide}
          fog={false}
          depthWrite={false}
        />
      </mesh>
      {night && (
        <points geometry={stars} renderOrder={1}>
          <pointsMaterial
            color="#dce8ff"
            size={0.28}
            sizeAttenuation={false}
            transparent
            opacity={0.86}
            depthWrite={false}
          />
        </points>
      )}
      <hemisphereLight
        args={
          night ? ["#8798c2", "#1d252c", 0.62] : ["#e8dbc4", "#343c36", 1.05]
        }
      />
      <ambientLight
        intensity={night ? 0.2 : 0.38}
        color={night ? "#8495bf" : "#e6d3b3"}
      />
      <directionalLight
        castShadow
        position={night ? [20, 28, -35] : [-24, 32, 12]}
        intensity={night ? 0.9 : 2.6}
        color={night ? "#a7bce8" : "#ffd49a"}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-38}
        shadow-camera-right={38}
        shadow-camera-top={38}
        shadow-camera-bottom={-38}
        shadow-camera-far={100}
        shadow-bias={-0.0002}
      />
      <directionalLight
        position={[30, 18, -34]}
        intensity={night ? 0.25 : 0.48}
        color={night ? "#6d83b1" : "#a6bac5"}
      />

      <mesh geometry={terrain} receiveShadow>
        <meshStandardMaterial vertexColors roughness={0.96} />
      </mesh>
      <mesh geometry={trail}>
        <meshStandardMaterial
          color={night ? "#4a4750" : "#76614d"}
          roughness={1}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh geometry={nearRange} position={[0, -1, -83]}>
        <meshStandardMaterial
          color={night ? "#40475a" : "#8c8578"}
          roughness={1}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh geometry={midRange} position={[0, -7, -103]}>
        <meshStandardMaterial
          color={night ? "#353e53" : "#a29a8a"}
          roughness={1}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh geometry={farRange} position={[0, -14, -125]}>
        <meshStandardMaterial
          color={night ? "#2b354b" : "#b3a995"}
          roughness={1}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[-20, 22, -43]}>
        <sphereGeometry args={[night ? 2.4 : 2.8, 20, 16]} />
        <meshBasicMaterial
          color={night ? "#dce6f6" : "#f5d69f"}
          transparent
          opacity={night ? 0.12 : 0.1}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[-20, 22, -43]}>
        <sphereGeometry args={[night ? 1.2 : 1.45, 24, 18]} />
        <meshBasicMaterial color={night ? "#e5ebf5" : "#fff0cf"} />
      </mesh>
      <MovingClouds night={night} />
      <Observatory night={night} />
      {night &&
        [...walkwayLanterns, ...observatoryLanterns].map(([x, z]) => (
          <WalkwayLantern key={`${x}-${z}`} x={x} z={z} />
        ))}
      {trees.map(([x, z, scale]) => (
        <PineTree key={`${x}-${z}`} x={x} z={z} scale={scale} night={night} />
      ))}
      {rocks.map(([x, z, scale]) => (
        <mesh
          key={`${x}-${z}`}
          castShadow
          receiveShadow
          position={[x, terrainHeight(x, z) + scale * 0.35, z]}
          rotation={[0.2, x, 0.1]}
          scale={[scale, scale * 0.72, scale * 0.85]}
        >
          <dodecahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color={night ? "#424957" : "#797264"}
            roughness={0.98}
          />
        </mesh>
      ))}
      {worldLocations.map((location) => (
        <Portal
          key={location.id}
          location={location}
          theme={theme}
          onOpen={onOpen}
        />
      ))}
      <WorldMovement inputRef={inputRef} onNearby={onNearby} />
    </>
  );
}

export default function ExperienceWorld({ theme, inputRef, onNearby, onOpen }) {
  return (
    <MountainEnvironment
      theme={theme}
      inputRef={inputRef}
      onNearby={onNearby}
      onOpen={onOpen}
    />
  );
}
