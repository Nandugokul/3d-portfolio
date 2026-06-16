import {
  Environment,
  Preload,
  useAnimations,
  useGLTF,
} from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import CanvasLoader from "../Loader";
import gsap from "gsap";
import {
  type ExperienceLayout,
} from "../../hooks/useExperienceLayout";

const GAP_FROM_LINE_PX = 80;
const ROBOT_SCALE_DESKTOP = 1.5;
const ROBOT_SCALE_TABLET = 0.85;
const TABLET_ROBOT_LANE_RATIO = 0.9;

const worldToScreenPx = (
  worldUnits: number,
  canvasRect: DOMRect,
  camera: THREE.PerspectiveCamera,
) => {
  const distance = Math.abs(camera.position.z);
  const vFOV = (camera.fov * Math.PI) / 180;
  const visibleHeight = 2 * Math.tan(vFOV / 2) * distance;
  const visibleWidth = visibleHeight * camera.aspect;

  return (worldUnits / visibleWidth) * canvasRect.width;
};

const getRobotHalfWidthPx = (
  group: THREE.Group,
  canvasRect: DOMRect,
  camera: THREE.PerspectiveCamera,
) => {
  const box = new THREE.Box3().setFromObject(group);
  const halfWidthWorld = (box.max.x - box.min.x) / 2;

  return worldToScreenPx(halfWidthWorld, canvasRect, camera);
};

const screenToWorld = (
  screenX: number,
  screenY: number,
  canvasRect: DOMRect,
  camera: THREE.PerspectiveCamera,
) => {
  const ndcX = ((screenX - canvasRect.left) / canvasRect.width) * 2 - 1;
  const ndcY = -((screenY - canvasRect.top) / canvasRect.height) * 2 + 1;

  const distance = Math.abs(camera.position.z);
  const vFOV = (camera.fov * Math.PI) / 180;
  const visibleHeight = 2 * Math.tan(vFOV / 2) * distance;
  const visibleWidth = visibleHeight * camera.aspect;

  return {
    x: ndcX * (visibleWidth / 2),
    y: ndcY * (visibleHeight / 2),
  };
};

const getCenterLineX = (section: Element) => {
  const icons = section.querySelectorAll(".vertical-timeline-element-icon");
  if (icons.length > 0) {
    const rect = icons[0].getBoundingClientRect();
    return rect.left + rect.width / 2;
  }

  const timeline = section.querySelector(".vertical-timeline");
  if (timeline) {
    const rect = timeline.getBoundingClientRect();
    return rect.left + rect.width / 2;
  }

  return window.innerWidth / 2;
};

const getVacantScreenX = (
  element: Element,
  centerLineX: number,
  robotHalfWidthPx: number,
  isOneColumn: boolean,
) => {
  if (isOneColumn) {
    return window.innerWidth * TABLET_ROBOT_LANE_RATIO;
  }

  const content = element.querySelector(".vertical-timeline-element-content");
  const gap = GAP_FROM_LINE_PX + robotHalfWidthPx;

  if (!content) {
    return centerLineX + gap;
  }

  const contentRect = content.getBoundingClientRect();
  const contentCenterX = contentRect.left + contentRect.width / 2;
  const contentOnLeft = contentCenterX < centerLineX;

  return contentOnLeft ? centerLineX + gap : centerLineX - gap;
};

const getTimelineElements = () => {
  const section = document.getElementById("work")?.closest("section");
  if (!section) return { section: null, elements: [] as Element[] };

  return {
    section,
    elements: Array.from(
      section.querySelectorAll(".vertical-timeline-element"),
    ),
  };
};

const getActiveCardIndex = (elements: Element[]) => {
  const focalY = window.innerHeight * 0.5;
  let closestIndex = 0;
  let closestDistance = Infinity;

  elements.forEach((el, index) => {
    const rect = el.getBoundingClientRect();
    const centerY = rect.top + rect.height / 2;
    const distance = Math.abs(centerY - focalY);

    if (distance < closestDistance) {
      closestDistance = distance;
      closestIndex = index;
    }
  });

  return closestIndex;
};

const Robot = ({
  setZIndex,
  layout,
}: {
  setZIndex: (zIndex: string) => void;
  layout: ExperienceLayout;
}) => {
  const group = useRef<THREE.Group>(null);
  const posTween = useRef<gsap.core.Tween | null>(null);
  const rotTween = useRef<gsap.core.Tween | null>(null);

  const { gl, camera } = useThree();
  const { scene: robot, animations } = useGLTF("./robot.glb");
  const { actions, names } = useAnimations(animations, group);

  const isOneColumn = layout === "tablet";
  const robotScale = isOneColumn ? ROBOT_SCALE_TABLET : ROBOT_SCALE_DESKTOP;

  useEffect(() => {
    actions[names[0]]?.reset().fadeIn(0.5).play();
  }, [actions, names]);

  useEffect(() => {
    const box = new THREE.Box3().setFromObject(robot);
    const center = box.getCenter(new THREE.Vector3());
    robot.position.sub(center);
  }, [robot]);

  useEffect(() => {
    const perspectiveCamera = camera as THREE.PerspectiveCamera;

    const updateRobotPosition = () => {
      if (!group.current) return;

      const { section, elements } = getTimelineElements();
      if (!section || elements.length === 0) return;

      const sectionRect = section.getBoundingClientRect();
      const canvasRect = gl.domElement.getBoundingClientRect();
      const centerLineX = getCenterLineX(section);
      const sectionInView =
        sectionRect.bottom > 120 && sectionRect.top < window.innerHeight - 120;

      group.current.visible = sectionInView;
      if (!sectionInView) return;

      const activeIndex = getActiveCardIndex(elements);
      const activeElement = elements[activeIndex];
      const activeRect = activeElement.getBoundingClientRect();

      const robotHalfWidthPx = getRobotHalfWidthPx(
        group.current,
        canvasRect,
        perspectiveCamera,
      );

      const screenX = getVacantScreenX(
        activeElement,
        centerLineX,
        robotHalfWidthPx,
        isOneColumn,
      );
      const screenY = activeRect.top + activeRect.height / 2;

      const { x: targetX, y: targetY } = screenToWorld(
        screenX,
        screenY,
        canvasRect,
        perspectiveCamera,
      );

      const targetRotY = isOneColumn
        ? -Math.PI / 2.5
        : screenX > centerLineX
          ? -Math.PI / 2.5
          : Math.PI / 2.5;

      setZIndex("z-10");

      posTween.current?.kill();
      rotTween.current?.kill();

      posTween.current = gsap.to(group.current.position, {
        x: targetX,
        y: targetY,
        z: 0,
        duration: 0.6,
        ease: "power2.out",
        overwrite: true,
      });

      rotTween.current = gsap.to(group.current.rotation, {
        y: targetRotY,
        duration: 0.6,
        ease: "power2.out",
        overwrite: true,
      });
    };

    updateRobotPosition();
    window.addEventListener("scroll", updateRobotPosition, { passive: true });
    window.addEventListener("resize", updateRobotPosition);

    return () => {
      window.removeEventListener("scroll", updateRobotPosition);
      window.removeEventListener("resize", updateRobotPosition);
      posTween.current?.kill();
      rotTween.current?.kill();
    };
  }, [setZIndex, gl, camera, isOneColumn]);

  return (
    <group ref={group}>
      <primitive object={robot} scale={robotScale} />
    </group>
  );
};

const RobotCanvas = ({ layout }: { layout: ExperienceLayout }) => {
  const [zIndex, setZIndex] = useState("z-10");

  return (
    <div
      className={`fixed inset-0 w-screen h-screen pointer-events-none ${zIndex}`}
    >
      <Canvas
        frameloop="always"
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0, 10], fov: 25 }}
        gl={{ preserveDrawingBuffer: true, alpha: true }}
        style={{ background: "transparent", pointerEvents: "none" }}
      >
        <Suspense fallback={<CanvasLoader />}>
          <Environment preset="city" />
          <Robot setZIndex={setZIndex} layout={layout} />
        </Suspense>

        <Preload all />
      </Canvas>
    </div>
  );
};

export default RobotCanvas;
