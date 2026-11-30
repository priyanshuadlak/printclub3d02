// THEPRINTCLUB3D - FULL SLICER ENGINE
// Authentic Cinematic Aesthetic & Industrial Grade Slicer Features
// 1. Initial Bed Empty (No preloaded model; displays clean watermark prompt)
// 2. Models render in selected Filament Color (Matte Slate, Carbon Black, Frost White, Soap Pink, etc.)
// 3. Maximize Icon located at Bottom-Right Corner of 3D Canvas (Minimize icon removed)
// 4. Auto-hide Navigation Bar on downward scroll and when Slicer window is maximized
// 5. Move Tool: Direct pick & place across print bed (no sub options, no Z-height lifting)
// 6. Scale Tool: Smooth interactive slider (20% to 300%) with reset button
// 7. Delete option located at the very end of top toolbar
// 8. Full multi-format support: .STL (Binary & ASCII with 36MB+ fast streaming), .3MF (XML mesh unzipping), and .OBJ

window.addEventListener('DOMContentLoaded', () => {
  const nozzleHead = document.getElementById('nozzleHead');
  const printedLayer = document.getElementById('printedLayer');
  const preloader = document.getElementById('preloader');

  let p = 0;
  const pInt = setInterval(() => {
    p += Math.floor(Math.random() * 8) + 4;
    if (p > 100) p = 100;
    if (nozzleHead) nozzleHead.style.left = p + '%';
    if (printedLayer) printedLayer.style.width = p + '%';
    if (p >= 100) {
      clearInterval(pInt);
      setTimeout(() => { 
        if (preloader) preloader.classList.add('loaded');
        initTwoGoodHeroAnimation();
      }, 200);
    }
  }, 25);

  initLocomotiveAnimation();
  initThree3DViewer();
  initSlicingConfigurator();
  initNavbarScrollHider();
  initTwoGoodVideoCursor();
  initTwoGoodCustomCursor();
  initTwoGoodVaultAnimation();
  setupCanvasDropzone();
  updatePlateUI(); // Initialize empty bed stats
  checkUrlModelParam(); // Auto-load model if navigated from model-detail.html
});

// TWO GOOD CO HERO GSAP ENTRANCE ANIMATION
function initTwoGoodHeroAnimation() {
  if (typeof gsap === 'undefined') {
    document.querySelectorAll('#page1 h1').forEach(h1 => {
      h1.style.opacity = '1';
      h1.style.transform = 'none';
    });
    const vid = document.querySelector('#video-container');
    if (vid) vid.style.opacity = '1';
    return;
  }

  // Animate top-right corner rule statement
  gsap.from(".tg-hero-corner-rule", {
    y: -15,
    opacity: 0,
    delay: 0.35,
    duration: 1.0,
    ease: "power2.out",
  });

  gsap.from("#page1 h1", {
    y: 120,
    opacity: 0,
    delay: 0.25,
    duration: 1.1,
    ease: "power3.out",
    stagger: 0.22,
  });

  gsap.from("#page1 #video-container", {
    scale: 0.92,
    opacity: 0,
    delay: 0.75,
    duration: 0.9,
    ease: "power2.out",
  });
}

// TWO GOOD CO VIDEO CONTAINER MAGNETIC PLAY BUTTON
function initTwoGoodVideoCursor() {
  const videocon = document.querySelector("#video-container");
  const playbtn = document.querySelector("#play");
  if (!videocon || !playbtn) return;

  videocon.addEventListener("mouseenter", function () {
    if (typeof gsap !== 'undefined') {
      gsap.to(playbtn, { scale: 1, opacity: 1, duration: 0.3, ease: "power2.out" });
    } else {
      playbtn.style.opacity = '1';
      playbtn.style.transform = 'translate(-50%, -50%) scale(1)';
    }
  });

  videocon.addEventListener("mouseleave", function () {
    if (typeof gsap !== 'undefined') {
      gsap.to(playbtn, { scale: 0, opacity: 0, duration: 0.3, ease: "power2.out" });
    } else {
      playbtn.style.opacity = '0';
      playbtn.style.transform = 'translate(-50%, -50%) scale(0)';
    }
  });

  videocon.addEventListener("mousemove", function (dets) {
    const rect = videocon.getBoundingClientRect();
    const x = dets.clientX - rect.left;
    const y = dets.clientY - rect.top;
    if (typeof gsap !== 'undefined') {
      gsap.to(playbtn, {
        left: x,
        top: y,
        duration: 0.18,
        ease: "power2.out"
      });
    } else {
      playbtn.style.left = x + 'px';
      playbtn.style.top = y + 'px';
    }
  });
}

// AUTO-HIDE NAVBAR ON SCROLL & ON MAXIMIZE
function initNavbarScrollHider() {
  const header = document.querySelector('header.site-header');
  if (!header) return;

  let lastScrollY = 0;
  const handleScroll = (currentScrollY) => {
    if (isMaximized) {
      header.classList.add('nav-hidden');
      return;
    }
    if (currentScrollY > 60 && currentScrollY > lastScrollY) {
      header.classList.add('nav-hidden');
    } else {
      header.classList.remove('nav-hidden');
    }
    lastScrollY = Math.max(0, currentScrollY);
  };

  if (window.locoScroll) {
    window.locoScroll.on('scroll', (args) => {
      handleScroll(args.scroll.y);
    });
  } else {
    window.addEventListener('scroll', () => {
      handleScroll(window.scrollY);
    }, { passive: true });
  }

  // Intercept anchor clicks for smooth scroll with Locomotive
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#' && document.querySelector(targetId)) {
        e.preventDefault();
        if (window.locoScroll) {
          window.locoScroll.scrollTo(targetId);
        } else {
          document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
}

// SCENE & SYSTEM GLOBALS
let scene, camera, renderer, bedGroup;
let isWireframe = false;
let autoRotate = false;
let isMaximized = false;

// Slicer tool mode: 'move', 'scale', 'selectFace'
let currentActiveTool = 'move';
let isSelectFaceMode = false;

// Multi-items on plate (Initially EMPTY)
let plateItems = [];
let selectedItemIndex = -1;

// Materials & Filament Color Settings
let currentMaterialKey = 'pla';
let currentInfillPercent = 100;
let currentFilamentColor = '#64748b';
let currentFilamentColorName = 'Matte Slate';

const materialSpecs = {
  pla: { name: 'PLA', density: 1.24, costPerGram: 4 },
  petg: { name: 'PETG', density: 1.27, costPerGram: 5 },
  abs: { name: 'ABS', density: 1.05, costPerGram: 6 },
  tpu: { name: 'TPU', density: 1.21, costPerGram: 8 }
};

function initThree3DViewer() {
  const container = document.getElementById('canvas-container');
  if (!container) return;

  const w = container.clientWidth || 760;
  const h = container.clientHeight || 480;

  scene = new THREE.Scene();

  camera = new THREE.PerspectiveCamera(40, w / h, 1, 4000);
  camera.position.set(170, 160, 210);

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  // Cinematic Studio Lights
  const ambient = new THREE.AmbientLight(0xffffff, 0.85);
  scene.add(ambient);

  const topProjector = new THREE.DirectionalLight(0xdcfce7, 1.4);
  topProjector.position.set(40, 200, 100);
  topProjector.castShadow = true;
  scene.add(topProjector);

  const coldRim = new THREE.DirectionalLight(0x38bdf8, 1.1);
  coldRim.position.set(-140, 90, -110);
  scene.add(coldRim);

  const softFill = new THREE.DirectionalLight(0xffffff, 0.45);
  softFill.position.set(100, -50, 100);
  scene.add(softFill);

  // Build the glowing grid print bed
  buildMockupPrintBed();

  // Setup raycaster and interactive bed controls
  setupControls(container);

  // Render loop
  function animate() {
    requestAnimationFrame(animate);
    if (autoRotate && plateItems.length > 0) {
      plateItems.forEach(it => { it.mesh.rotation.y += 0.005; });
    }
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', handleViewportResize);
}

function handleViewportResize() {
  const container = document.getElementById('canvas-container');
  if (!container || !renderer || !camera) return;
  const nw = container.clientWidth;
  const nh = container.clientHeight;
  if (nw === 0 || nh === 0) return;
  camera.aspect = nw / nh;
  camera.updateProjectionMatrix();
  renderer.setSize(nw, nh);
}

function buildMockupPrintBed() {
  bedGroup = new THREE.Group();
  const bedSize = 190;

  // Cyber cyan grid lines
  const grid = new THREE.GridHelper(bedSize, 19, 0x38bdf8, 0x1f2937);
  grid.position.y = 0;
  bedGroup.add(grid);

  // Base build sheet plate
  const plateGeo = new THREE.BoxGeometry(bedSize + 8, 3, bedSize + 8);
  const plateMat = new THREE.MeshStandardMaterial({
    color: 0x0f131a,
    roughness: 0.9,
    metalness: 0.1
  });
  const plate = new THREE.Mesh(plateGeo, plateMat);
  plate.position.y = -1.8;
  plate.receiveShadow = true;
  bedGroup.add(plate);

  const edgeGeo = new THREE.EdgesGeometry(plateGeo);
  const edgeMat = new THREE.LineBasicMaterial({ color: 0x64748b, linewidth: 1.5 });
  const edge = new THREE.LineSegments(edgeGeo, edgeMat);
  edge.position.y = -1.8;
  bedGroup.add(edge);

  scene.add(bedGroup);
}

// DYNAMIC FILAMENT MATERIAL PREVIEW
function getModelMaterial(isSelected = false) {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color(currentFilamentColor),
    roughness: isSelected ? 0.32 : 0.45,
    metalness: isSelected ? 0.35 : 0.2,
    wireframe: isWireframe
  });
}

// MULTI-ITEM MANAGEMENT
function addModelToPlate(mesh, name, volCm3, areaCm2, bbox) {
  const item = {
    id: Date.now() + Math.random(),
    name: name || 'Model Item',
    mesh: mesh,
    volumeCm3: volCm3,
    surfaceAreaCm2: areaCm2,
    boundingBox: bbox,
    scaleFactor: 1.0,
    isSelected: true
  };

  scene.add(mesh);
  plateItems.push(item);
  selectPlateItem(plateItems.length - 1);
  updatePlateUI();
}

function getSelectedItem() {
  if (plateItems.length === 0) return null;
  if (selectedItemIndex < 0 || selectedItemIndex >= plateItems.length) selectedItemIndex = 0;
  return plateItems[selectedItemIndex];
}

function selectPlateItem(index) {
  if (index < 0 || index >= plateItems.length) {
    selectedItemIndex = -1;
    updatePlateUI();
    return;
  }
  selectedItemIndex = index;

  plateItems.forEach((it, i) => {
    it.isSelected = (i === index);
    it.mesh.traverse(child => {
      if (child.isMesh && child.material) {
        child.material.color.setStyle(currentFilamentColor);
        child.material.roughness = it.isSelected ? 0.32 : 0.45;
        child.material.metalness = it.isSelected ? 0.35 : 0.2;
      }
    });
  });

  // Sync scale slider with currently selected item's scale
  const cur = getSelectedItem();
  if (cur) {
    const scalePct = Math.round(cur.scaleFactor * 100);
    const slider = document.getElementById('scaleSlider');
    const sliderVal = document.getElementById('scaleSliderVal');
    if (slider) slider.value = scalePct;
    if (sliderVal) sliderVal.innerText = `${scalePct}%`;
  }

  updatePlateUI();
}

function updatePlateUI() {
  const emptyNotice = document.getElementById('emptyBedNotice');
  const itemsContainer = document.getElementById('plateItemsList');
  const countBadge = document.getElementById('badgePlateCount');
  const elDim = document.getElementById('statDimensions');
  const elVol = document.getElementById('statVolume');
  const elPos = document.getElementById('statPosition');

  // Handle completely empty bed
  if (plateItems.length === 0) {
    if (emptyNotice) emptyNotice.style.display = 'flex';
    if (itemsContainer) itemsContainer.innerHTML = '';
    if (countBadge) countBadge.innerText = '0 Models';
    if (elDim) elDim.innerText = '--';
    if (elVol) elVol.innerText = '0.0 cm³ (0 items)';
    if (elPos) elPos.innerText = '--';
    calculateBambuActualMaterial();
    return;
  }

  // Bed has models
  if (emptyNotice) emptyNotice.style.display = 'none';

  if (itemsContainer) {
    itemsContainer.innerHTML = plateItems.map((it, idx) => `
      <div class="plate-item-chip ${it.isSelected ? 'selected' : ''}" onclick="selectPlateItem(${idx})">
        <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:140px;">
          ${idx + 1}. ${it.name}
        </span>
        <span style="font-size:9px; opacity:0.8;">${it.volumeCm3.toFixed(0)}cm³</span>
      </div>
    `).join('');
  }

  if (countBadge) {
    countBadge.innerText = `${plateItems.length} Model${plateItems.length > 1 ? 's' : ''}`;
  }

  let totalVol = 0;
  plateItems.forEach(it => { totalVol += it.volumeCm3 * Math.pow(it.scaleFactor, 3); });

  const cur = getSelectedItem();
  if (cur) {
    const s = cur.scaleFactor;
    if (elDim) elDim.innerText = `${(cur.boundingBox.x * s).toFixed(1)} x ${(cur.boundingBox.z * s).toFixed(1)} x ${(cur.boundingBox.y * s).toFixed(1)} mm`;
    if (elPos) elPos.innerText = `X: ${cur.mesh.position.x.toFixed(1)} Y: ${cur.mesh.position.z.toFixed(1)} Z: 0.0 mm`;
  } else {
    if (elDim) elDim.innerText = '--';
    if (elPos) elPos.innerText = '--';
  }
  if (elVol) elVol.innerText = `${totalVol.toFixed(1)} cm³ (${plateItems.length} item${plateItems.length > 1 ? 's' : ''})`;

  calculateBambuActualMaterial();
}

// SLICER TOOLBAR NAVIGATION (MOVE, SCALE, SELECT FACE)
window.selectTransformTool = function (tool) {
  currentActiveTool = tool;
  isSelectFaceMode = false;
  const banner = document.getElementById('faceSelectBanner');
  if (banner) banner.style.display = 'none';

  ['toolMove', 'toolScale', 'toolLayFlat'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active');
  });

  const activeBtn = document.getElementById(
    tool === 'move' ? 'toolMove' :
      (tool === 'scale' ? 'toolScale' : 'toolLayFlat')
  );
  if (activeBtn) activeBtn.classList.add('active');

  const floatingBar = document.getElementById('transformFloatingBar');
  const scalePanel = document.getElementById('scaleControls');

  // Show floating bar only when Scale tool is active
  if (tool === 'scale') {
    if (floatingBar) floatingBar.style.display = 'flex';
    if (scalePanel) scalePanel.style.display = 'flex';
    const cur = getSelectedItem();
    if (cur) {
      const p = Math.round(cur.scaleFactor * 100);
      const slider = document.getElementById('scaleSlider');
      const sliderVal = document.getElementById('scaleSliderVal');
      if (slider) slider.value = p;
      if (sliderVal) sliderVal.innerText = `${p}%`;
    }
  } else {
    if (floatingBar) floatingBar.style.display = 'none';
  }
};

// SCALE SLIDER INTERACTION (SMOOTH REAL-TIME SCALING)
window.onScaleSliderChange = function (val) {
  const cur = getSelectedItem();
  if (!cur) {
    showToast('Add or select a 3D model first.');
    return;
  }
  const pct = parseInt(val, 10);
  const factor = pct / 100.0;
  cur.scaleFactor = Math.max(0.2, Math.min(3.0, factor));
  cur.mesh.scale.set(cur.scaleFactor, cur.scaleFactor, cur.scaleFactor);
  dropModelToBedSurface(cur.mesh);

  const valEl = document.getElementById('scaleSliderVal');
  if (valEl) valEl.innerText = `${pct}%`;

  updatePlateUI();
};

window.resetModelScale = function () {
  const cur = getSelectedItem();
  if (!cur) return;
  cur.scaleFactor = 1.0;
  cur.mesh.scale.set(1, 1, 1);
  dropModelToBedSurface(cur.mesh);

  const slider = document.getElementById('scaleSlider');
  const valEl = document.getElementById('scaleSliderVal');
  if (slider) slider.value = 100;
  if (valEl) valEl.innerText = '100%';

  updatePlateUI();
};

// SELECT FACE TO LAY ON BED
window.activateSelectFaceMode = function () {
  if (plateItems.length === 0) {
    showToast('Add a 3D model to the bed first.');
    return;
  }
  isSelectFaceMode = true;
  currentActiveTool = 'selectFace';

  ['toolMove', 'toolScale'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active');
  });
  document.getElementById('toolLayFlat').classList.add('active');

  const floatingBar = document.getElementById('transformFloatingBar');
  if (floatingBar) floatingBar.style.display = 'none';

  document.getElementById('faceSelectBanner').style.display = 'flex';
  showToast('Click any surface facet on the model to lay that face flat on the bed.');
};

window.exitSelectFaceMode = function () {
  isSelectFaceMode = false;
  document.getElementById('faceSelectBanner').style.display = 'none';
  selectTransformTool('move');
};

function performLayOnFaceByNormal(intersectFace, intersectObject) {
  const cur = getSelectedItem();
  if (!cur) return;

  const normal = intersectFace.normal.clone();
  const normalMatrix = new THREE.Matrix3().getNormalMatrix(intersectObject.matrixWorld);
  normal.applyMatrix3(normalMatrix).normalize();

  // Lay face flat on build plate: normal should face directly down (0, -1, 0)
  const targetDown = new THREE.Vector3(0, -1, 0);
  const q = new THREE.Quaternion().setFromUnitVectors(normal, targetDown);
  cur.mesh.applyQuaternion(q);

  dropModelToBedSurface(cur.mesh);
  showToast('Selected face laid flat on build plate!');
  exitSelectFaceMode();
  updatePlateUI();
}

function dropModelToBedSurface(mesh) {
  mesh.updateMatrixWorld(true);
  const bbox = new THREE.Box3().setFromObject(mesh);
  mesh.position.y -= bbox.min.y;
}

// MAXIMIZE CORNER ICON TOGGLE (FULLSCREEN VIEWPORT)
window.toggleMaximizeSlicer = function () {
  const card = document.getElementById('slicerCardViewport');
  const svgIcon = document.getElementById('svgMaximizeIcon');
  const header = document.querySelector('header.site-header');

  isMaximized = !isMaximized;

  if (card) {
    card.classList.toggle('maximized', isMaximized);
  }

  // When maximized, hide top navigation bar completely
  if (header) {
    if (isMaximized) header.classList.add('nav-hidden');
    else header.classList.remove('nav-hidden');
  }

  if (svgIcon) {
    if (isMaximized) {
      svgIcon.innerHTML = '<path d="M4 14h6v6M20 10h-6V4M10 14l-7 7M14 10l7-7"/>';
    } else {
      svgIcon.innerHTML = '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>';
    }
  }

  setTimeout(handleViewportResize, 60);
};

window.centerModelOnBed = function () {
  const cur = getSelectedItem();
  if (!cur) {
    showToast('Add a 3D model first.');
    return;
  }
  cur.mesh.position.x = 0;
  cur.mesh.position.z = 0;
  dropModelToBedSurface(cur.mesh);
  showToast(`"${cur.name}" centered on build plate`);
  updatePlateUI();
};

window.duplicateSelectedItem = function () {
  const cur = getSelectedItem();
  if (!cur) {
    showToast('Add a 3D model first.');
    return;
  }
  const cloned = cur.mesh.clone(true);
  cloned.position.x += 25;
  cloned.position.z += 20;
  addModelToPlate(cloned, `${cur.name} (Copy)`, cur.volumeCm3, cur.surfaceAreaCm2, { ...cur.boundingBox });
  showToast(`Duplicated "${cur.name}" on build plate`);
};

// DELETE BUTTON (AT THE VERY END OF TOOLBAR)
window.deleteSelectedItem = function () {
  if (plateItems.length === 0) return;
  const cur = getSelectedItem();
  if (!cur) return;

  scene.remove(cur.mesh);
  plateItems.splice(selectedItemIndex, 1);
  selectedItemIndex = Math.max(0, selectedItemIndex - 1);

  if (plateItems.length === 0) {
    selectedItemIndex = -1;
    showToast('Removed model. Bed is now empty.');
  } else {
    selectPlateItem(selectedItemIndex);
    showToast(`Removed "${cur.name}" from plate`);
  }
  updatePlateUI();
};

// INTERACTIVE MOUSE CONTROLS (CLICK TO SELECT, BED DRAGGING, CAMERA ORBIT)
let raycaster = new THREE.Raycaster();
let mouseVector = new THREE.Vector2();
let bedPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
let planeIntersect = new THREE.Vector3();
let dragOffset = new THREE.Vector3();
let isDraggingModel = false;

function setupControls(dom) {
  let isOrbiting = false;
  let isPanning = false;
  let startX = 0, startY = 0;
  let target = new THREE.Vector3(0, 20, 0);

  camera.lookAt(target);

  dom.addEventListener('contextmenu', e => e.preventDefault());

  dom.addEventListener('mousedown', (e) => {
    startX = e.clientX;
    startY = e.clientY;
    autoRotate = false;

    const rect = dom.getBoundingClientRect();
    mouseVector.x = ((e.clientX - rect.left) / dom.clientWidth) * 2 - 1;
    mouseVector.y = -((e.clientY - rect.top) / dom.clientHeight) * 2 + 1;
    raycaster.setFromCamera(mouseVector, camera);

    // Check hit on any model on plate
    const meshTargets = [];
    plateItems.forEach(it => {
      it.mesh.traverse(child => { if (child.isMesh) meshTargets.push(child); });
    });
    const modelHits = raycaster.intersectObjects(meshTargets, true);

    if (modelHits.length > 0 && e.button === 0) {
      if (isSelectFaceMode && modelHits[0].face) {
        performLayOnFaceByNormal(modelHits[0].face, modelHits[0].object);
        return;
      }

      const hitObj = modelHits[0].object;
      const idx = plateItems.findIndex(it => it.mesh === hitObj || it.mesh.getObjectById(hitObj.id));
      if (idx !== -1) {
        selectPlateItem(idx);
      }

      const cur = getSelectedItem();
      if (cur && currentActiveTool === 'move') {
        isDraggingModel = true;
        if (raycaster.ray.intersectPlane(bedPlane, planeIntersect)) {
          dragOffset.copy(cur.mesh.position).sub(planeIntersect);
        }
        return;
      }
    }

    if (e.button === 2 || e.shiftKey) {
      isPanning = true;
    } else if (e.button === 0) {
      isOrbiting = true;
    }
  });

  window.addEventListener('mouseup', () => {
    isOrbiting = false;
    isPanning = false;
    if (isDraggingModel) {
      isDraggingModel = false;
      const cur = getSelectedItem();
      if (cur) dropModelToBedSurface(cur.mesh);
      updatePlateUI();
    }
  });

  dom.addEventListener('mousemove', (e) => {
    const rect = dom.getBoundingClientRect();
    mouseVector.x = ((e.clientX - rect.left) / dom.clientWidth) * 2 - 1;
    mouseVector.y = -((e.clientY - rect.top) / dom.clientHeight) * 2 + 1;

    const cur = getSelectedItem();

    // Direct Move Dragging across Bed Surface (No Z-axis lifting)
    if (isDraggingModel && cur) {
      raycaster.setFromCamera(mouseVector, camera);
      if (raycaster.ray.intersectPlane(bedPlane, planeIntersect)) {
        cur.mesh.position.x = Math.max(-85, Math.min(85, planeIntersect.x + dragOffset.x));
        cur.mesh.position.z = Math.max(-85, Math.min(85, planeIntersect.z + dragOffset.z));
      }
      updatePlateUI();
      return;
    }

    if (!isOrbiting && !isPanning) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if (isOrbiting) {
      const rotSpeed = 0.007;
      const x = camera.position.x - target.x;
      const z = camera.position.z - target.z;
      const cos = Math.cos(dx * rotSpeed);
      const sin = Math.sin(dx * rotSpeed);

      camera.position.x = target.x + (x * cos - z * sin);
      camera.position.z = target.z + (x * sin + z * cos);
      camera.position.y = Math.max(10, Math.min(500, camera.position.y + dy * 0.35));
      camera.lookAt(target);
    } else if (isPanning) {
      camera.position.x -= dx * 0.35;
      camera.position.y += dy * 0.35;
      target.x -= dx * 0.35;
      target.y += dy * 0.35;
      camera.lookAt(target);
    }

    startX = e.clientX;
    startY = e.clientY;
  });

  dom.addEventListener('wheel', (e) => {
    e.preventDefault();
    const factor = e.deltaY * 0.15;
    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    camera.position.addScaledVector(dir, -factor * 0.2);

    const dist = camera.position.distanceTo(target);
    if (dist < 30) camera.position.addScaledVector(dir, -10);
    if (dist > 800) camera.position.addScaledVector(dir, 10);
  }, { passive: false });

  // ── TOUCH SUPPORT FOR MOBILE ──────────────────────────────────────────────
  let touchStartX = 0, touchStartY = 0;
  let lastTouchDist = 0; // for pinch-zoom
  let isTouchDraggingModel = false;
  let touchMoveActive = false;

  function getTouchMidpoint(touches) {
    const t0 = touches[0], t1 = touches[1];
    return { x: (t0.clientX + t1.clientX) / 2, y: (t0.clientY + t1.clientY) / 2 };
  }

  function getTouchDist(touches) {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }

  dom.addEventListener('touchstart', (e) => {
    autoRotate = false;
    touchMoveActive = false;
    isTouchDraggingModel = false;

    if (e.touches.length === 1) {
      const t = e.touches[0];
      touchStartX = t.clientX;
      touchStartY = t.clientY;

      // Raycast to check if finger landed on a model
      const rect = dom.getBoundingClientRect();
      mouseVector.x = ((t.clientX - rect.left) / dom.clientWidth) * 2 - 1;
      mouseVector.y = -((t.clientY - rect.top) / dom.clientHeight) * 2 + 1;
      raycaster.setFromCamera(mouseVector, camera);

      const meshTargets = [];
      plateItems.forEach(it => { it.mesh.traverse(child => { if (child.isMesh) meshTargets.push(child); }); });
      const hits = raycaster.intersectObjects(meshTargets, true);

      if (hits.length > 0) {
        if (isSelectFaceMode && hits[0].face) {
          performLayOnFaceByNormal(hits[0].face, hits[0].object);
          return;
        }
        const idx = plateItems.findIndex(it => it.mesh === hits[0].object || it.mesh.getObjectById(hits[0].object.id));
        if (idx !== -1) selectPlateItem(idx);

        const cur = getSelectedItem();
        if (cur && currentActiveTool === 'move') {
          isTouchDraggingModel = true;
          if (raycaster.ray.intersectPlane(bedPlane, planeIntersect)) {
            dragOffset.copy(cur.mesh.position).sub(planeIntersect);
          }
        }
      }
    } else if (e.touches.length === 2) {
      lastTouchDist = getTouchDist(e.touches);
      const mid = getTouchMidpoint(e.touches);
      touchStartX = mid.x;
      touchStartY = mid.y;
    }
  }, { passive: true });

  dom.addEventListener('touchmove', (e) => {
    e.preventDefault();
    touchMoveActive = true;

    if (e.touches.length === 1) {
      const t = e.touches[0];
      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;

      if (isTouchDraggingModel) {
        // Move model on bed surface
        const rect = dom.getBoundingClientRect();
        mouseVector.x = ((t.clientX - rect.left) / dom.clientWidth) * 2 - 1;
        mouseVector.y = -((t.clientY - rect.top) / dom.clientHeight) * 2 + 1;
        raycaster.setFromCamera(mouseVector, camera);
        const cur = getSelectedItem();
        if (cur && raycaster.ray.intersectPlane(bedPlane, planeIntersect)) {
          cur.mesh.position.x = Math.max(-85, Math.min(85, planeIntersect.x + dragOffset.x));
          cur.mesh.position.z = Math.max(-85, Math.min(85, planeIntersect.z + dragOffset.z));
        }
        updatePlateUI();
      } else {
        // Single finger: orbit camera
        const rotSpeed = 0.007;
        const x = camera.position.x - target.x;
        const z = camera.position.z - target.z;
        const cos = Math.cos(dx * rotSpeed);
        const sin = Math.sin(dx * rotSpeed);
        camera.position.x = target.x + (x * cos - z * sin);
        camera.position.z = target.z + (x * sin + z * cos);
        camera.position.y = Math.max(10, Math.min(500, camera.position.y + dy * 0.35));
        camera.lookAt(target);
      }

      touchStartX = t.clientX;
      touchStartY = t.clientY;

    } else if (e.touches.length === 2) {
      // Two fingers: pinch-zoom + pan
      const newDist = getTouchDist(e.touches);
      const delta = lastTouchDist - newDist;
      lastTouchDist = newDist;

      // Pinch zoom
      const dir = new THREE.Vector3();
      camera.getWorldDirection(dir);
      camera.position.addScaledVector(dir, delta * 0.3);
      const dist = camera.position.distanceTo(target);
      if (dist < 30) camera.position.addScaledVector(dir, -10);
      if (dist > 800) camera.position.addScaledVector(dir, 10);

      // Two-finger pan
      const mid = getTouchMidpoint(e.touches);
      const panDx = mid.x - touchStartX;
      const panDy = mid.y - touchStartY;
      camera.position.x -= panDx * 0.3;
      camera.position.y += panDy * 0.3;
      target.x -= panDx * 0.3;
      target.y += panDy * 0.3;
      camera.lookAt(target);
      touchStartX = mid.x;
      touchStartY = mid.y;
    }
  }, { passive: false });

  dom.addEventListener('touchend', (e) => {
    if (isTouchDraggingModel) {
      isTouchDraggingModel = false;
      const cur = getSelectedItem();
      if (cur) dropModelToBedSurface(cur.mesh);
      updatePlateUI();
    }
    touchMoveActive = false;
  }, { passive: true });
  // ── END TOUCH SUPPORT ─────────────────────────────────────────────────────
}

// CANVAS DRAG & DROP FOR 3D FILES
function setupCanvasDropzone() {
  const container = document.getElementById('canvas-container');
  if (!container) return;

  ['dragenter', 'dragover'].forEach(name => {
    container.addEventListener(name, (e) => {
      e.preventDefault();
      container.style.boxShadow = 'inset 0 0 40px rgba(56, 189, 248, 0.4)';
    });
  });

  ['dragleave', 'drop'].forEach(name => {
    container.addEventListener(name, (e) => {
      e.preventDefault();
      container.style.boxShadow = 'none';
    });
  });

  container.addEventListener('drop', (e) => {
    e.preventDefault();
    if (e.dataTransfer && e.dataTransfer.files) {
      handleFilesList(Array.from(e.dataTransfer.files));
    }
  });
}

// MULTI-FILE UPLOAD HANDLER (.STL, .3MF, .OBJ)
window.handleFileUpload = function (input) {
  if (!input.files || input.files.length === 0) return;
  handleFilesList(Array.from(input.files));
  input.value = ''; // Reset for re-selection
};

function handleFilesList(files) {
  files.forEach((file, idx) => {
    const ext = file.name.split('.').pop().toLowerCase();
    showToast(`Parsing ${file.name.toUpperCase()} CAD file...`);

    if (ext === 'stl') {
      const reader = new FileReader();
      reader.onload = function (e) {
        try {
          const res = parseSTLWithFullSupport(e.target.result);
          if (res && res.geometry) {
            processParsedGeometry(res.geometry, file.name, res.volumeCm3, res.surfaceAreaCm2, idx);
          } else {
            showToast(`Could not parse ${file.name}`);
          }
        } catch (err) {
          console.error(err);
          showToast(`Error parsing STL: ${file.name}`);
        }
      };
      reader.readAsArrayBuffer(file);
    } else if (ext === '3mf') {
      const reader = new FileReader();
      reader.onload = async function (e) {
        try {
          const res = await parse3MFBuffer(e.target.result);
          if (res && res.geometry) {
            processParsedGeometry(res.geometry, file.name, res.volumeCm3, res.surfaceAreaCm2, idx);
          } else {
            showToast(`Could not parse 3MF mesh in ${file.name}`);
          }
        } catch (err) {
          console.error(err);
          showToast(`Error parsing 3MF: ${file.name}`);
        }
      };
      reader.readAsArrayBuffer(file);
    } else if (ext === 'obj') {
      const reader = new FileReader();
      reader.onload = function (e) {
        try {
          const res = parseOBJText(e.target.result);
          if (res && res.geometry) {
            processParsedGeometry(res.geometry, file.name, res.volumeCm3, res.surfaceAreaCm2, idx);
          } else {
            showToast(`Could not parse OBJ geometry: ${file.name}`);
          }
        } catch (err) {
          console.error(err);
          showToast(`Error parsing OBJ: ${file.name}`);
        }
      };
      reader.readAsText(file);
    } else {
      showToast(`Unsupported format .${ext}. Please use .STL, .3MF, or .OBJ`);
    }
  });
}

function processParsedGeometry(geometry, fileName, volCm3, areaCm2, fileIndex) {
  geometry.computeBoundingBox();
  const box = geometry.boundingBox;
  const size = new THREE.Vector3();
  box.getSize(size);

  const realVol = volCm3 > 0.5 ? volCm3 : (size.x * size.y * size.z * 0.00045);
  const realArea = areaCm2 > 1.0 ? areaCm2 : (2 * (size.x * size.y + size.y * size.z + size.x * size.z) / 100);

  geometry.center();

  // Model created in current filament color
  const mat = getModelMaterial(true);
  const mesh = new THREE.Mesh(geometry, mat);

  const xOffset = (fileIndex % 3 - 1) * 35;
  const zOffset = Math.floor(fileIndex / 3) * 35;
  mesh.position.set(xOffset, size.y / 2, zOffset);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  addModelToPlate(mesh, fileName, realVol, realArea, { x: size.x, y: size.y, z: size.z });

  const maxDim = Math.max(size.x, size.y, size.z);
  const camDist = Math.max(160, maxDim * 2.2);
  camera.position.set(camDist * 0.8, camDist * 0.7, camDist * 0.9);
  camera.lookAt(0, 20, 0);

  showToast(`Loaded "${fileName}" on build plate!`);
}

// ROBUST HIGH-CAPACITY STL PARSER (BINARY & ASCII - HANDLES 36MB+ LARGE FILES LIKE single_color.stl)
function parseSTLWithFullSupport(buffer) {
  if (buffer.byteLength < 84) return null;

  const reader = new DataView(buffer);
  const triangleCount = reader.getUint32(80, true);
  const expectedBinarySize = 84 + triangleCount * 50;

  if (expectedBinarySize === buffer.byteLength) {
    return parseBinarySTLFast(buffer, triangleCount);
  }

  const headerCheck = new Uint8Array(buffer, 0, Math.min(512, buffer.byteLength));
  let headerText = '';
  for (let i = 0; i < headerCheck.length; i++) headerText += String.fromCharCode(headerCheck[i]);

  if (headerText.toLowerCase().includes('solid') && headerText.toLowerCase().includes('facet')) {
    const text = new TextDecoder().decode(buffer);
    return parseAsciiSTL(text);
  } else {
    const estimatedTriangles = Math.floor((buffer.byteLength - 84) / 50);
    return parseBinarySTLFast(buffer, estimatedTriangles);
  }
}

function parseBinarySTLFast(buffer, triangles) {
  const reader = new DataView(buffer);
  const positions = new Float32Array(triangles * 9);
  const normals = new Float32Array(triangles * 9);

  let offset = 84;
  let posIdx = 0;
  let totalSignedVol = 0;
  let totalArea = 0;

  for (let i = 0; i < triangles; i++) {
    if (offset + 50 > buffer.byteLength) break;

    const nx = reader.getFloat32(offset, true);
    const ny = reader.getFloat32(offset + 4, true);
    const nz = reader.getFloat32(offset + 8, true);
    offset += 12;

    const p1x = reader.getFloat32(offset, true);
    const p1y = reader.getFloat32(offset + 4, true);
    const p1z = reader.getFloat32(offset + 8, true);
    offset += 12;

    const p2x = reader.getFloat32(offset, true);
    const p2y = reader.getFloat32(offset + 4, true);
    const p2z = reader.getFloat32(offset + 8, true);
    offset += 12;

    const p3x = reader.getFloat32(offset, true);
    const p3y = reader.getFloat32(offset + 4, true);
    const p3z = reader.getFloat32(offset + 8, true);
    offset += 14;

    positions[posIdx] = p1x; positions[posIdx + 1] = p1y; positions[posIdx + 2] = p1z;
    positions[posIdx + 3] = p2x; positions[posIdx + 4] = p2y; positions[posIdx + 5] = p2z;
    positions[posIdx + 6] = p3x; positions[posIdx + 7] = p3y; positions[posIdx + 8] = p3z;

    normals[posIdx] = nx; normals[posIdx + 1] = ny; normals[posIdx + 2] = nz;
    normals[posIdx + 3] = nx; normals[posIdx + 4] = ny; normals[posIdx + 5] = nz;
    normals[posIdx + 6] = nx; normals[posIdx + 7] = ny; normals[posIdx + 8] = nz;

    posIdx += 9;

    const crossX = p2y * p3z - p2z * p3y;
    const crossY = p2z * p3x - p2x * p3z;
    const crossZ = p2x * p3y - p2y * p3x;
    totalSignedVol += (p1x * crossX + p1y * crossY + p1z * crossZ) / 6.0;

    const v1x = p2x - p1x, v1y = p2y - p1y, v1z = p2z - p1z;
    const v2x = p3x - p1x, v2y = p3y - p1y, v2z = p3z - p1z;
    const cx = v1y * v2z - v1z * v2y, cy = v1z * v2x - v1x * v2z, cz = v1x * v2y - v1y * v2x;
    totalArea += 0.5 * Math.sqrt(cx * cx + cy * cy + cz * cz);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));

  const volumeCm3 = Math.abs(totalSignedVol) / 1000.0;
  const surfaceAreaCm2 = totalArea / 100.0;
  return { geometry, volumeCm3, surfaceAreaCm2 };
}

function parseAsciiSTL(text) {
  const lines = text.split('\n');
  const positions = [];
  const vertexRegex = /vertex\s+([-\d.eE]+)\s+([-\d.eE]+)\s+([-\d.eE]+)/;
  let curTri = [];
  let totalSignedVol = 0, totalArea = 0;

  for (let line of lines) {
    line = line.trim();
    const match = vertexRegex.exec(line);
    if (match) {
      curTri.push([parseFloat(match[1]), parseFloat(match[2]), parseFloat(match[3])]);
      if (curTri.length === 3) {
        const [p1, p2, p3] = curTri;
        positions.push(...p1, ...p2, ...p3);

        const crossX = p2[1] * p3[2] - p2[2] * p3[1];
        const crossY = p2[2] * p3[0] - p2[0] * p3[2];
        const crossZ = p2[0] * p3[1] - p2[1] * p3[0];
        totalSignedVol += (p1[0] * crossX + p1[1] * crossY + p1[2] * crossZ) / 6.0;

        const v1x = p2[0] - p1[0], v1y = p2[1] - p1[1], v1z = p2[2] - p1[2];
        const v2x = p3[0] - p1[0], v2y = p3[1] - p1[1], v2z = p3[2] - p1[2];
        const cx = v1y * v2z - v1z * v2y, cy = v1z * v2x - v1x * v2z, cz = v1x * v2y - v1y * v2x;
        totalArea += 0.5 * Math.sqrt(cx * cx + cy * cy + cz * cz);

        curTri = [];
      }
    }
  }

  if (positions.length === 0) return null;

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3));
  geometry.computeVertexNormals();

  const volumeCm3 = Math.abs(totalSignedVol) / 1000.0;
  const surfaceAreaCm2 = totalArea / 100.0;
  return { geometry, volumeCm3, surfaceAreaCm2 };
}

// 3MF FILE PARSER (ZIP ARCHIVE EXTRACTION VIA JSZIP)
async function parse3MFBuffer(buffer) {
  if (typeof JSZip === 'undefined') {
    throw new Error('JSZip library not loaded');
  }

  const zip = await JSZip.loadAsync(buffer);
  let modelXmlFile = null;

  zip.forEach((relPath, file) => {
    if (relPath.toLowerCase().endsWith('.model')) {
      modelXmlFile = file;
    }
  });

  if (!modelXmlFile) {
    throw new Error('No .model file found in 3MF archive');
  }

  const xmlText = await modelXmlFile.async('text');
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlText, 'application/xml');

  const vertices = [];
  const vertexNodes = xmlDoc.querySelectorAll('vertex');
  vertexNodes.forEach(vNode => {
    vertices.push([
      parseFloat(vNode.getAttribute('x') || 0),
      parseFloat(vNode.getAttribute('y') || 0),
      parseFloat(vNode.getAttribute('z') || 0)
    ]);
  });

  const positions = [];
  const triangleNodes = xmlDoc.querySelectorAll('triangle');
  let totalSignedVol = 0, totalArea = 0;

  triangleNodes.forEach(tNode => {
    const v1Idx = parseInt(tNode.getAttribute('v1'), 10);
    const v2Idx = parseInt(tNode.getAttribute('v2'), 10);
    const v3Idx = parseInt(tNode.getAttribute('v3'), 10);

    const p1 = vertices[v1Idx];
    const p2 = vertices[v2Idx];
    const p3 = vertices[v3Idx];

    if (p1 && p2 && p3) {
      positions.push(...p1, ...p2, ...p3);

      const crossX = p2[1] * p3[2] - p2[2] * p3[1];
      const crossY = p2[2] * p3[0] - p2[0] * p3[2];
      const crossZ = p2[0] * p3[1] - p2[1] * p3[0];
      totalSignedVol += (p1[0] * crossX + p1[1] * crossY + p1[2] * crossZ) / 6.0;

      const v1x = p2[0] - p1[0], v1y = p2[1] - p1[1], v1z = p2[2] - p1[2];
      const v2x = p3[0] - p1[0], v2y = p3[1] - p1[1], v2z = p3[2] - p1[2];
      const cx = v1y * v2z - v1z * v2y, cy = v1z * v2x - v1x * v2z, cz = v1x * v2y - v1y * v2x;
      totalArea += 0.5 * Math.sqrt(cx * cx + cy * cy + cz * cz);
    }
  });

  if (positions.length === 0) return null;

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3));
  geometry.computeVertexNormals();

  const volumeCm3 = Math.abs(totalSignedVol) / 1000.0;
  const surfaceAreaCm2 = totalArea / 100.0;
  return { geometry, volumeCm3, surfaceAreaCm2 };
}

// OBJ FILE PARSER (FAST TEXT PARSER)
function parseOBJText(text) {
  const lines = text.split('\n');
  const vertices = [];
  const positions = [];
  let totalSignedVol = 0, totalArea = 0;

  for (let line of lines) {
    line = line.trim();
    if (line.startsWith('v ')) {
      const parts = line.split(/\s+/).slice(1);
      vertices.push([parseFloat(parts[0]), parseFloat(parts[1]), parseFloat(parts[2])]);
    } else if (line.startsWith('f ')) {
      const parts = line.split(/\s+/).slice(1);
      const faceIndices = parts.map(p => {
        const vIdx = parseInt(p.split('/')[0], 10);
        return vIdx > 0 ? vIdx - 1 : vertices.length + vIdx;
      });

      for (let i = 1; i < faceIndices.length - 1; i++) {
        const p1 = vertices[faceIndices[0]];
        const p2 = vertices[faceIndices[i]];
        const p3 = vertices[faceIndices[i + 1]];

        if (p1 && p2 && p3) {
          positions.push(...p1, ...p2, ...p3);

          const crossX = p2[1] * p3[2] - p2[2] * p3[1];
          const crossY = p2[2] * p3[0] - p2[0] * p3[2];
          const crossZ = p2[0] * p3[1] - p2[1] * p3[0];
          totalSignedVol += (p1[0] * crossX + p1[1] * crossY + p1[2] * crossZ) / 6.0;

          const v1x = p2[0] - p1[0], v1y = p2[1] - p1[1], v1z = p2[2] - p1[2];
          const v2x = p3[0] - p1[0], v2y = p3[1] - p1[1], v2z = p3[2] - p1[2];
          const cx = v1y * v2z - v1z * v2y, cy = v1z * v2x - v1x * v2z, cz = v1x * v2y - v1y * v2x;
          totalArea += 0.5 * Math.sqrt(cx * cx + cy * cy + cz * cz);
        }
      }
    }
  }

  if (positions.length === 0) return null;

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3));
  geometry.computeVertexNormals();

  const volumeCm3 = Math.abs(totalSignedVol) / 1000.0;
  const surfaceAreaCm2 = totalArea / 100.0;
  return { geometry, volumeCm3, surfaceAreaCm2 };
}

// BAMBU LAB EXACT SLICING CALCULATION
function calculateBambuActualMaterial() {
  const mat = materialSpecs[currentMaterialKey] || materialSpecs.pla;

  const massEl = document.getElementById('actualMaterialMass');
  const lengthEl = document.getElementById('actualFilamentLength');
  const timeEl = document.getElementById('actualPrintTime');
  const priceEl = document.getElementById('livePriceDisplay');

  // If no models on bed, show zero metrics
  if (plateItems.length === 0) {
    if (massEl) massEl.innerText = '0.0 g';
    if (lengthEl) lengthEl.innerText = '0.00 m';
    if (timeEl) timeEl.innerText = '0h 00m';
    if (priceEl) priceEl.innerText = '$0.00';
    return;
  }

  let totalPlateVolumeCm3 = 0;
  plateItems.forEach(it => {
    const s = it.scaleFactor;
    const itemVol = it.volumeCm3 * Math.pow(s, 3);
    const itemArea = it.surfaceAreaCm2 * Math.pow(s, 2);

    const shellVol = itemArea * 0.084;
    const coreVol = Math.max(0, itemVol - shellVol);
    const infillVol = coreVol * (currentInfillPercent / 100.0);
    const supportVol = itemVol * 0.05;

    totalPlateVolumeCm3 += Math.min(itemVol * 1.05, shellVol + infillVol + supportVol);
  });

  const actualMassGrams = totalPlateVolumeCm3 * mat.density;
  const volumeMm3 = totalPlateVolumeCm3 * 1000;
  const filamentLengthMeters = volumeMm3 / 2405.28;

  const printSeconds = (volumeMm3 / 16.5) + (plateItems.length * 240) + 120;
  const totalMins = Math.round(printSeconds / 60);
  const hours = Math.floor(totalMins / 60);
  const mins = totalMins % 60;

  const livePrice = (actualMassGrams * mat.costPerGram).toFixed(2);

  if (massEl) massEl.innerText = `${actualMassGrams.toFixed(1)} g`;
  if (lengthEl) lengthEl.innerText = `${filamentLengthMeters.toFixed(2)} m`;
  if (timeEl) timeEl.innerText = `${hours}h ${mins}m`;
  if (priceEl) priceEl.innerText = `₹${livePrice}`;
}

function initSlicingConfigurator() {
  // Material tag selection (PLA, PETG, ABS, Resin, PA-CF)
  document.querySelectorAll('.mat-pill-exact').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.mat-pill-exact').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentMaterialKey = pill.dataset.mat;
      calculateBambuActualMaterial();
    });
  });

  // Filament color selection swatches
  document.querySelectorAll('.color-swatch-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.color-swatch-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilamentColor = btn.dataset.color;
      currentFilamentColorName = btn.dataset.name;

      const label = document.getElementById('selectedColorName');
      if (label) label.innerText = currentFilamentColorName;

      // Dynamically update material color of all models in Three.js viewport
      plateItems.forEach(it => {
        it.mesh.traverse(child => {
          if (child.isMesh && child.material) {
            child.material.color.setStyle(currentFilamentColor);
          }
        });
      });

      showToast(`Filament color: ${currentFilamentColorName}`);
    });
  });

  // Infill slider
  const slider = document.getElementById('infillSlider');
  const infillNum = document.getElementById('infillPercentNum');
  if (slider) {
    slider.addEventListener('input', (e) => {
      currentInfillPercent = parseInt(e.target.value);
      if (infillNum) infillNum.innerText = currentInfillPercent + '%';
      calculateBambuActualMaterial();
    });
  }
}

let queueCount = 0;
window.orderCurrentPrint = function () {
  if (plateItems.length === 0) {
    showToast('Add a 3D model before ordering.');
    return;
  }
  queueCount++;
  const badge = document.getElementById('cartCounter');
  if (badge) badge.innerText = queueCount;
  const price = document.getElementById('livePriceDisplay').innerText;
  showToast(`${plateItems.length} model(s) in ${currentFilamentColorName} added to production queue (${price})`);
};

// ==========================================================================
// MAKERWORLD MODEL VAULT & DYNAMIC DETAILS MODAL (WITH EMBEDDED 3D VIEWER)
// ==========================================================================

const vaultModelsDatabase = {
  'soldermate': {
    id: 'soldermate',
    title: 'SolderMate - Fully 3D Printed Desk Soldering Companion',
    category: 'Functional',
    author: 'Leonic',
    handle: '@leonic_4855504',
    avatar: 'L',
    rating: 5.0,
    reviewsCount: '14 reviews',
    desc: 'Universal desk soldering vise for PCBs & wires. 100% 3D printed, support-free, and fully hardware-free. Features dual self-locking vise jaws with integrated lead-screw knob mechanism.',
    likes: '871',
    downloads: '2,292',
    comments: '62',
    views: '12k',
    updatedDate: 'November 14, 2026',
    images: [
      'assets/images/makerworld_detail1.png',
      'assets/images/makerworld_detail2.png',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80'
    ],
    files: [
      { name: 'PCB-卡钳(1)', ext: '3MF', size: '250 kB', date: 'November 6, 2026' },
      { name: 'pcb-卡钳1', ext: 'STL', size: '915 kB', date: 'November 7, 2026' },
      { name: 'SolderMate_LeadScrew', ext: 'STL', size: '420 kB', date: 'November 8, 2026' }
    ],
    detailsGuide: `
      <strong>Printing Recommendations:</strong><br>
      • Layer Height: 0.20mm Standard (0.16mm for smoother lead-screw threads)<br>
      • Infill: 20-25% Gyroid or Grid<br>
      • Wall Loops: 3 walls for strength<br>
      • Material: PLA, PETG or ABS (PETG recommended for soldering heat resistance)<br>
      • Supports: NONE required. Designed specifically for overhang-free printing.
    `,
    commentsList: [
      { user: 'BambuMaker_99', text: 'Printed in Bambu PLA Matte Gray and Orange, tolerances are spot on! Works amazingly for keyboard soldering.' },
      { user: 'TechFabIndia', text: 'Printed in 2 hours flat. The gear mechanism is super satisfying and holds 1.6mm boards firmly.' }
    ],
    volCm3: 135,
    areaCm2: 260
  },
  'cyber-skull': {
    id: 'cyber-skull',
    title: 'Cyberpunk Glowing Skull (Bio-Mech Edition)',
    category: 'Props & Art',
    author: 'TylerD',
    handle: '@tyler_durden_3d',
    avatar: 'T',
    rating: 4.9,
    reviewsCount: '28 reviews',
    desc: 'Intricate cyberpunk anatomical skull with hollow eye cavities suited for 5mm LEDs. Optimized surface topology with Voronoi cranial lattice.',
    likes: '420',
    downloads: '1,640',
    comments: '44',
    views: '9.4k',
    updatedDate: 'November 12, 2026',
    images: [
      'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1608248597359-00f722e03254?w=800&auto=format&fit=crop&q=80'
    ],
    files: [
      { name: 'CyberSkull_V3_HighPoly', ext: 'STL', size: '14.2 MB', date: 'November 10, 2026' },
      { name: 'CyberSkull_Multicolor', ext: '3MF', size: '6.8 MB', date: 'November 10, 2026' }
    ],
    detailsGuide: 'Print with tree supports enabled on build plate only. 15% infill, 0.12mm layer height gives immaculate bone and cybernetic detail.',
    commentsList: [
      { user: 'NeonCrafter', text: 'Added pink and cyan LEDs in the eyes. Looks insane in dark room lighting!' }
    ],
    volCm3: 180,
    areaCm2: 340
  },
  'gear-fidget': {
    id: 'gear-fidget',
    title: 'Intricate Mechanical Gear Fidget (Dual-Track)',
    category: 'Gadgets',
    author: 'Project_Mayhem',
    handle: '@mayhem_lab',
    avatar: 'M',
    rating: 4.8,
    reviewsCount: '19 reviews',
    desc: 'High-speed planetary gear fidget toy. 100% print-in-place with 0.25mm clearance between gear teeth. Spins effortlessly right off the build plate.',
    likes: '315',
    downloads: '1,420',
    comments: '36',
    views: '8.1k',
    updatedDate: 'November 10, 2026',
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80'
    ],
    files: [
      { name: 'DualGear_PrintInPlace', ext: 'STL', size: '3.1 MB', date: 'November 8, 2026' },
      { name: 'GearFidget_Bambu_AMS', ext: '3MF', size: '1.4 MB', date: 'November 9, 2026' }
    ],
    detailsGuide: 'Ensure bed adhesion is calibrated. Clean plate with IPA before printing. Do not use brim as it can fuse gear teeth.',
    commentsList: [
      { user: 'MakerAlex', text: 'Printed in PETG. Spun on the first try with zero resistance!' }
    ],
    volCm3: 75,
    areaCm2: 130
  },
  'pink-soap': {
    id: 'pink-soap',
    title: '"PINK SOAP" Desk Organizer (Fight Club Tribute)',
    category: 'Functional',
    author: 'Narrator',
    handle: '@soap_club',
    avatar: 'S',
    rating: 5.0,
    reviewsCount: '41 reviews',
    desc: 'Iconic cinematic desk organizer styled after the legendary pink soap bar with engraved lettering. Dual internal compartments for cards, USB drives & pens.',
    likes: '520',
    downloads: '2,100',
    comments: '58',
    views: '15k',
    updatedDate: 'November 14, 2026',
    images: [
      'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800&auto=format&fit=crop&q=80'
    ],
    files: [
      { name: 'PinkSoap_DeskTray', ext: 'STL', size: '2.8 MB', date: 'November 12, 2026' },
      { name: 'Soap_Embossed_Lid', ext: '3MF', size: '1.9 MB', date: 'November 12, 2026' }
    ],
    detailsGuide: 'Printed in Soap Pink PLA with 0.16mm layer height and ironing enabled on top surfaces for silky smooth soap bar texture.',
    commentsList: [
      { user: 'Tyler_Fan', text: '1st rule of 3D printing is you print this organizer immediately!' }
    ],
    volCm3: 110,
    areaCm2: 210
  },
  'flex-dragon': {
    id: 'flex-dragon',
    title: 'Articulating Flexible Imperial Dragon',
    category: 'Props & Art',
    author: 'Marla_S',
    handle: '@marla_art',
    avatar: 'D',
    rating: 4.9,
    reviewsCount: '32 reviews',
    desc: 'Fully articulated interlocking dragon with multi-segment flexible spine and realistic scale detailing. Prints in one piece without assembly.',
    likes: '480',
    downloads: '1,980',
    comments: '49',
    views: '11.8k',
    updatedDate: 'November 9, 2026',
    images: [
      'https://images.unsplash.com/photo-1563089145-599997674d42?w=800&auto=format&fit=crop&q=80'
    ],
    files: [
      { name: 'FlexDragon_FullBody', ext: 'STL', size: '8.4 MB', date: 'November 5, 2026' }
    ],
    detailsGuide: 'Print speed: 50mm/s for first 5 layers. Silk dual-color filament looks best.',
    commentsList: [
      { user: 'DragonMaster', text: 'Silk dual color filament makes this look legendary on display.' }
    ],
    volCm3: 140,
    areaCm2: 280
  },
  'camera-mount': {
    id: 'camera-mount',
    title: 'Heavy-Duty Industrial Camera Rig & Rig Mount',
    category: 'Functional',
    author: 'Mantserhav',
    handle: '@mantser_eng',
    avatar: 'C',
    rating: 4.9,
    reviewsCount: '15 reviews',
    desc: 'High rigidity modular camera cage mount with standard 1/4-20 thread inserts and Arca-Swiss dovetail compatibility.',
    likes: '290',
    downloads: '980',
    comments: '22',
    views: '6.7k',
    updatedDate: 'November 7, 2026',
    images: [
      'https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=800&auto=format&fit=crop&q=80'
    ],
    files: [
      { name: 'CameraRig_MainClamp', ext: 'STL', size: '4.7 MB', date: 'November 6, 2026' }
    ],
    detailsGuide: 'Print with PA-CF or PETG for load-bearing tensile strength. 4 walls, 35% infill.',
    commentsList: [
      { user: 'CinemaPro', text: 'Solid as a rock, holds my mirrorless setup without vibration.' }
    ],
    volCm3: 160,
    areaCm2: 290
  },
  'topology-bracket': {
    id: 'topology-bracket',
    title: 'Generative Topology Optimized Structural Bracket',
    category: 'Functional',
    author: 'AeroDesign',
    handle: '@aero_design',
    avatar: 'A',
    rating: 4.8,
    reviewsCount: '18 reviews',
    desc: 'FEA stress-simulated structural bracket with material removed where forces are zero. Incredible strength-to-weight ratio.',
    likes: '312',
    downloads: '1,120',
    comments: '17',
    views: '7.2k',
    updatedDate: 'November 5, 2026',
    images: [
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&auto=format&fit=crop&q=80'
    ],
    files: [
      { name: 'Topology_Bracket_Light', ext: 'STL', size: '3.9 MB', date: 'November 3, 2026' }
    ],
    detailsGuide: 'Ideal in ABS or PA-CF for automotive or drone applications.',
    commentsList: [{ user: 'Droneworks', text: 'Reduced weight by 45% compared to stock aluminum bracket.' }],
    volCm3: 115,
    areaCm2: 230
  },
  'spiral-vase': {
    id: 'spiral-vase',
    title: 'Parametric Spiral Lattice Vase & Ambient Lamp Shade',
    category: 'Props & Art',
    author: 'Marla_S',
    handle: '@marla_art',
    avatar: 'M',
    rating: 4.7,
    reviewsCount: '21 reviews',
    desc: 'Algorithmic twisted lattice vase suited for vase mode (spiralize outer contour) or standard dual-wall transparent resin printing.',
    likes: '265',
    downloads: '840',
    comments: '14',
    views: '5.9k',
    updatedDate: 'November 3, 2026',
    images: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&auto=format&fit=crop&q=80'
    ],
    files: [
      { name: 'SpiralVase_VaseMode', ext: 'STL', size: '5.1 MB', date: 'November 2, 2026' }
    ],
    detailsGuide: 'Enable "Spiralize Outer Contour" in Bambu Studio / PrusaSlicer. 0.6mm line width recommended.',
    commentsList: [{ user: 'DecoPrints', text: 'Printed in translucent PETG with warm LED inside - looks stunning.' }],
    volCm3: 85,
    areaCm2: 180
  },
  'planetary-ring': {
    id: 'planetary-ring',
    title: 'Bi-Directional Planetary Gear Ring Companion',
    category: 'Gadgets',
    author: 'Mamat_Vliar',
    handle: '@mamat_vliar',
    avatar: 'P',
    rating: 4.6,
    reviewsCount: '16 reviews',
    desc: 'Compact tactile planetary gear mechanism with outer knurled grip ring for continuous tactile spinning.',
    likes: '195',
    downloads: '734',
    comments: '11',
    views: '4.8k',
    updatedDate: 'November 1, 2026',
    images: [
      'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80'
    ],
    files: [
      { name: 'Planetary_Ring_Knurled', ext: 'STL', size: '2.5 MB', date: 'October 30, 2026' }
    ],
    detailsGuide: '0.16mm layer height, 100% infill for satisfying weight and smooth rotation.',
    commentsList: [{ user: 'RingMaker', text: 'Fits nicely on desk or as pocket fidget.' }],
    volCm3: 60,
    areaCm2: 110
  },
  'tactical-clamp': {
    id: 'tactical-clamp',
    title: 'Heavy Duty Tactical Quick-Release Vise Clamp',
    category: 'Functional',
    author: 'Mantserhav',
    handle: '@mantser_eng',
    avatar: 'K',
    rating: 4.7,
    reviewsCount: '12 reviews',
    desc: 'High clamping force quick-release tactical clamp with acme thread and rubberized pad grip slots.',
    likes: '188',
    downloads: '612',
    comments: '9',
    views: '4.3k',
    updatedDate: 'October 28, 2026',
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80'
    ],
    files: [
      { name: 'Tactical_Clamp_Assembly', ext: '3MF', size: '3.6 MB', date: 'October 27, 2026' }
    ],
    detailsGuide: 'Use PETG or ASA with 5 walls for maximum clamping pressure.',
    commentsList: [{ user: 'WorkshopPro', text: 'Holds workpiece securely while sawing and drilling.' }],
    volCm3: 95,
    areaCm2: 190
  }
};

let activeModalModel = null;
let modal3DScene, modal3DCamera, modal3DRenderer, modal3DMeshGroup;
let modal3DInited = false;
let isModal3DOrbiting = false, isModal3DPanning = false;
let modal3DStartX = 0, modal3DStartY = 0;
let modal3DTarget = new THREE.Vector3(0, 0, 0);

// OPEN MODEL DETAILS PAGE (NAVIGATE TO DEDICATED HTML PAGE)
window.openModelDetailPage = function (modelId) {
  window.location.href = `model-detail.html?id=${encodeURIComponent(modelId)}`;
};

// Check if URL has ?loadModel= from model-detail.html 'Open in Studio Slicer'
function checkUrlModelParam() {
  const params = new URLSearchParams(window.location.search);
  const loadId = params.get('loadModel');
  if (loadId && vaultModelsDatabase[loadId]) {
    const m = vaultModelsDatabase[loadId];
    setTimeout(() => {
      const geo = createVaultProceduralGeometry(m.title);
      geo.computeVertexNormals();
      processParsedGeometry(geo, m.title + '.stl', m.volCm3 || 120, m.areaCm2 || 240, plateItems.length);
      const studio = document.getElementById('studio');
      if (studio) studio.scrollIntoView({ behavior: 'smooth' });
      showToast('Loaded ' + m.title + ' onto Print Bed for instant slicing & quote!');
    }, 400);
  }
}

// Procedural Geometry generator for Vault models
function createVaultProceduralGeometry(title) {
  const n = title.toLowerCase();
  if (n.includes('soldermate') || n.includes('vise')) {
    return new THREE.BoxGeometry(45, 14, 25);
  } else if (n.includes('skull')) {
    return new THREE.DodecahedronGeometry(22, 1);
  } else if (n.includes('gear')) {
    return new THREE.CylinderGeometry(24, 24, 10, 16);
  } else if (n.includes('soap')) {
    return new THREE.BoxGeometry(42, 16, 28);
  } else if (n.includes('dragon')) {
    return new THREE.TorusKnotGeometry(16, 5, 64, 8);
  } else if (n.includes('camera') || n.includes('clamp')) {
    return new THREE.BoxGeometry(32, 28, 24);
  } else if (n.includes('vase')) {
    return new THREE.CylinderGeometry(15, 22, 48, 20);
  } else {
    return new THREE.BoxGeometry(28, 28, 28);
  }
}

// ==========================================================================
// LOCOMOTIVE SMOOTH SCROLL & GSAP SCROLLTRIGGER PROXY SETUP
// ==========================================================================
function initLocomotiveAnimation() {
  if (typeof LocomotiveScroll === 'undefined') return null;
  const mainEl = document.querySelector("#main");
  if (!mainEl) return null;

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  const locoScroll = new LocomotiveScroll({
    el: mainEl,
    smooth: true,
    smartphone: { smooth: false },
    tablet: { smooth: false }
  });

  window.locoScroll = locoScroll;

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    locoScroll.on("scroll", ScrollTrigger.update);

    ScrollTrigger.scrollerProxy("#main", {
      scrollTop(value) {
        return arguments.length
          ? locoScroll.scrollTo(value, 0, 0)
          : locoScroll.scroll.instance.scroll.y;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
      pinType: mainEl.style.transform ? "transform" : "fixed",
    });

    ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
    ScrollTrigger.refresh();
  }

  return locoScroll;
}

// TWO GOOD CO SIGNATURE FLOATING CURSOR ANIMATION
function initTwoGoodCustomCursor() {
  const cursor = document.getElementById("cursor");
  if (!cursor) return;

  // Track mouse coordinates across the entire viewport
  window.addEventListener("mousemove", function (e) {
    if (typeof gsap !== 'undefined') {
      gsap.to(cursor, {
        left: e.clientX,
        top: e.clientY,
        duration: 0.22,
        ease: "power2.out",
        overwrite: "auto"
      });
    } else {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    }
  });

  attachCursorHoverToColumns();
}

function attachCursorHoverToColumns() {
  const cursor = document.getElementById("cursor");
  if (!cursor) return;

  const cards = document.querySelectorAll(".tg-product-column, .tg-drawer-card");
  cards.forEach(card => {
    if (card._hasCursorListener) return;
    card._hasCursorListener = true;

    card.addEventListener("mouseenter", function () {
      if (typeof gsap !== 'undefined') {
        gsap.to(cursor, {
          transform: "translate(-50%, -50%) scale(1)",
          duration: 0.28,
          ease: "power2.out"
        });
      } else {
        cursor.style.transform = "translate(-50%, -50%) scale(1)";
      }
    });

    card.addEventListener("mouseleave", function () {
      if (typeof gsap !== 'undefined') {
        gsap.to(cursor, {
          transform: "translate(-50%, -50%) scale(0)",
          duration: 0.28,
          ease: "power2.out"
        });
      } else {
        cursor.style.transform = "translate(-50%, -50%) scale(0)";
      }
    });
  });
}

// TWO GOOD CO SCROLLTRIGGER ENTRANCE ANIMATION FOR VAULT CARDS
function initTwoGoodVaultAnimation() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.from("#tgFourColGrid .tg-product-column", {
    scrollTrigger: {
      trigger: "#vault",
      scroller: "#main",
      start: "top 80%",
      toggleActions: "play none none none"
    },
    y: 50,
    opacity: 0,
    duration: 0.85,
    stagger: 0.12,
    ease: "power2.out"
  });
}

// EXPAND / COLLAPSE VAULT DRAWER
window.toggleVaultExpand = function() {
  const drawer = document.getElementById('tgVaultDrawer');
  const btn = document.getElementById('tgVaultExpandBtn');
  if (!drawer || !btn) return;

  const chevron = btn.querySelector('.tg-expand-chevron');
  const label = btn.querySelector('.tg-expand-label');
  const isHidden = drawer.style.display === 'none' || drawer.classList.contains('collapsed');

  if (isHidden) {
    drawer.style.display = 'block';
    drawer.classList.remove('collapsed');
    drawer.classList.add('expanded');
    if (label) label.textContent = 'COLLAPSE VAULT';

    if (typeof gsap !== 'undefined') {
      if (chevron) {
        gsap.to(chevron, { rotation: 180, duration: 0.35, ease: "power2.out" });
      }
      gsap.fromTo(drawer, 
        { height: 0, opacity: 0 }, 
        { height: 'auto', opacity: 1, duration: 0.5, ease: "power2.out" }
      );
      gsap.from(drawer.querySelectorAll('.tg-product-column'), {
        y: 40,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: "power2.out",
        delay: 0.1
      });
    } else {
      drawer.style.opacity = '1';
    }

    attachCursorHoverToColumns();
    setTimeout(() => {
      if (window.locoScroll) window.locoScroll.update();
      if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
    }, 550);
  } else {
    if (label) label.textContent = 'EXPAND VAULT';

    if (typeof gsap !== 'undefined') {
      if (chevron) {
        gsap.to(chevron, { rotation: 0, duration: 0.35, ease: "power2.out" });
      }
      gsap.to(drawer, {
        height: 0,
        opacity: 0,
        duration: 0.38,
        ease: "power2.inOut",
        onComplete: () => {
          drawer.style.display = 'none';
          drawer.classList.remove('expanded');
          drawer.classList.add('collapsed');
          if (window.locoScroll) window.locoScroll.update();
          if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
        }
      });
    } else {
      drawer.style.display = 'none';
      if (window.locoScroll) window.locoScroll.update();
    }
  }
};

// VAULT BAR CATEGORY FILTER (ALL, FUNCTIONAL, GADGETS, ART & LAMPS, FREE STL)
window.filterVaultCategories = function(cat, btn) {
  const allBtns = document.querySelectorAll('.vault-bar-tabs .vault-bar-tab-btn');
  allBtns.forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  const allColumns = document.querySelectorAll('.vault-section-wrap .elem, .vault-section-wrap2 .elem');
  allColumns.forEach(elem => {
    if (typeof gsap !== 'undefined') {
      gsap.to(elem, {
        opacity: 0.35,
        duration: 0.15,
        onComplete: () => {
          gsap.to(elem, { opacity: 1, duration: 0.3, ease: 'power2.out' });
        }
      });
    }
  });

  setTimeout(() => {
    if (window.locoScroll) window.locoScroll.update();
  }, 350);
};

// CATEGORY FILTER (ALL, COLLABS, FUNCTIONAL, GADGETS, FREE STL)
window.filterVaultCategory = function(cat, btn) {
  const allBtns = document.querySelectorAll('.vault-filter-tabs .vault-tab-pill');
  allBtns.forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  const allCards = document.querySelectorAll('#tgFourColGrid .tg-product-column, #tgVaultDrawer .tg-product-column');
  allCards.forEach(card => {
    const itemCat = (card.getAttribute('data-category') || '').toLowerCase();
    const shouldShow = (cat === 'all') || itemCat.includes(cat.toLowerCase());

    if (typeof gsap !== 'undefined') {
      if (shouldShow) {
        card.style.display = 'flex';
        gsap.to(card, { opacity: 1, scale: 1, duration: 0.35, ease: "power2.out" });
      } else {
        gsap.to(card, { 
          opacity: 0.18, 
          scale: 0.98, 
          duration: 0.3, 
          ease: "power2.out"
        });
      }
    } else {
      card.style.display = shouldShow ? 'flex' : 'none';
    }
  });

  setTimeout(() => {
    if (window.locoScroll) window.locoScroll.update();
  }, 400);
};

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.innerText = msg;
  toast.classList.add('show');
  setTimeout(() => { toast.classList.remove('show'); }, 3000);
}


// ==========================================================================
// HOW IT WORKS - INTERACTIVE 6-STEP CONTROLLER
// ==========================================================================
const hiwStepsData = {
  1: {
    badge: 'Step 1 · You',
    title: 'Pick what you want',
    desc: 'Browse our community model vault and add parts directly onto the digital print bed, drop your own custom 3D files (.STL, .3MF, .OBJ), or request a custom functional CAD model designed from scratch.',
    bullets: [
      'Six base industrial engineering filaments (PLA, PETG, ABS, Resin, PA-CF)',
      'Arrange and slice multiple models onto one build plate simultaneously',
      'Not sure? Describe your physical use case and our engineers will recommend specs'
    ]
  },
  2: {
    badge: 'Step 2 · You',
    title: 'Request a quote',
    desc: 'Select your infill density, filament color, and finish tolerance. The live pricing algorithm estimates filament grams, print runtime, and costs instantaneously right on your screen.',
    bullets: [
      'Instant real-time pricing calculation based on Bambu Lab high-speed slicing metrics',
      'Upload single models or batch assemblies with automated volume analysis',
      'Add custom assembly notes, heat-set insert requirements, or deadline constraints'
    ]
  },
  3: {
    badge: 'Step 3 · PrintClub',
    title: 'Quote & mockup',
    desc: 'Our slicing team conducts an automated DFM (Design for Additive Manufacturing) review to verify overhang angles, structural wall thickness, layer adhesion, and build orientation.',
    bullets: [
      'Detailed automated printability report identifying potential overhang or weak points',
      'Gantry orientation preview ensuring optimum strength along mechanical load axes',
      'Locked transparent quote with volume discount breakdown and guaranteed timeline'
    ]
  },
  4: {
    badge: 'Step 4 · You',
    title: 'Approve & confirm',
    desc: 'Review the verified print orientation, filament batch, and delivery schedule. One click approves the build order and dispatches it straight to the active print farm queue.',
    bullets: [
      '100% satisfaction guarantee before print production begins',
      'Instant order confirmation with live queue tracking ID',
      'Direct contact with your dedicated print technician throughout the run'
    ]
  },
  5: {
    badge: 'Step 5 · PrintClub',
    title: 'Produce & inspect',
    desc: 'Your parts are manufactured on calibrated Bambu Lab P1S/X1C machines with dual-sided textured PEI plates, followed by support removal, deburring, and digital caliper QA inspection.',
    bullets: [
      'Precision printing at 0.12mm to 0.20mm high-speed layer heights',
      'Dry-box filament storage ensuring zero stringing, bubbling, or delamination',
      'Full post-processing inspection measuring tolerances against your 3D CAD specs'
    ]
  },
  6: {
    badge: 'Step 6 · PrintClub',
    title: 'Deliver to your desk',
    desc: 'Carefully packaged in anti-static, moisture-sealed shockproof packaging and dispatched via express courier straight to your door or workshop workbench.',
    bullets: [
      'Vacuum-sealed packaging with desiccants to protect hygroscopic engineering materials',
      'Real-time courier dispatch tracking with doorstep delivery updates',
      'Ready to install, bolt, or test out of the box with zero post-cleanup required'
    ]
  }
};

window.switchHiwStep = function (stepNum) {
  const step = hiwStepsData[stepNum];
  if (!step) return;

  // Update tabs active state
  document.querySelectorAll('.hiw-step-tab').forEach(tab => {
    if (parseInt(tab.dataset.step) === stepNum) {
      tab.classList.add('active');
    } else {
      tab.classList.remove('active');
    }
  });

  // Update Left Glass Panel
  const badgeEl = document.getElementById('hiwStepBadge');
  const titleEl = document.getElementById('hiwStepTitle');
  const descEl = document.getElementById('hiwStepDesc');
  const bulletsEl = document.getElementById('hiwBulletList');

  if (badgeEl) badgeEl.textContent = step.badge;
  if (titleEl) titleEl.textContent = step.title;
  if (descEl) descEl.textContent = step.desc;

  // Update Right Glass Panel bullets
  if (bulletsEl) {
    bulletsEl.innerHTML = step.bullets.map(b => `
      <li>
        <span class="hiw-square-bullet"></span>
        <span class="hiw-bullet-text">${b}</span>
      </li>
    `).join('');
  }
};


// ==========================================================================
// SIDEBAR, CART, WISHLIST, ORDERS & MODAL CONTROLLERS
// ==========================================================================

// 1. Sidebar Drawer Toggle
window.toggleSidebarMenu = function (show) {
  const panel = document.getElementById('sidebarDrawerPanel');
  const overlay = document.getElementById('sidebarDrawerOverlay');
  if (!panel || !overlay) return;

  if (show) {
    panel.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  } else {
    panel.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
};

// 2. Auth Modal Toggle
window.openSignInModal = function () {
  toggleSidebarMenu(false);
  const modal = document.getElementById('signInModalBackdrop');
  if (modal) modal.classList.add('active');
};

window.closeSignInModal = function () {
  const modal = document.getElementById('signInModalBackdrop');
  if (modal) modal.classList.remove('active');
};

window.simulateSignIn = function () {
  const email = document.getElementById('authEmailInput').value;
  if (!email) {
    showToast('Please enter your email to sign in');
    return;
  }
  closeSignInModal();
  showToast('Welcome back, ' + email.split('@')[0] + '!');
};

// 3. Wishlist Management
let wishlistItems = ['soldermate', 'cyber-skull', 'gear-fidget'];

window.removeFromWishlist = function (btnElement, id) {
  const card = btnElement.closest('.vault-card-item');
  if (card) {
    card.style.opacity = '0';
    card.style.transform = 'scale(0.85)';
    setTimeout(() => {
      card.remove();
      wishlistItems = wishlistItems.filter(item => item !== id);
      updateWishlistCounters();
      showToast('Removed model from wishlist');
    }, 200);
  }
};

function updateWishlistCounters() {
  const navBadge = document.getElementById('navWishlistBadge');
  const secCounter = document.getElementById('wishlistCounterNum');
  if (navBadge) navBadge.textContent = wishlistItems.length;
  if (secCounter) secCounter.textContent = wishlistItems.length;
}

// 4. Cart Operations
let cartItems = [];

window.toggleCartDrawer = function (open) {
  // Scrolls smoothly to the dedicated Cart section
  const cartSection = document.getElementById('cart');
  if (cartSection) {
    cartSection.scrollIntoView({ behavior: 'smooth' });
  }
};

window.checkoutCart = function () {
  if (cartItems.length === 0) {
    showToast('Your print cart is currently empty. Slice a model first!');
    return;
  }
  showToast('Connecting to Bambu Lab Print Farm dispatcher...');
  setTimeout(() => {
    showToast('Order confirmed! Dispatched to printer queue.');
    cartItems = [];
    updateCartUI();
  }, 1000);
};

window.clearCart = function () {
  cartItems = [];
  updateCartUI();
  showToast('Print cart cleared');
};

function updateCartUI() {
  const listContainer = document.getElementById('cartItemsList');
  const emptyView = document.getElementById('emptyCartView');
  const navBadge = document.getElementById('navCartBadge');
  const sideBadge = document.getElementById('sidebarCartCount');
  const countSpan = document.getElementById('cartTotalItemsCount');
  const subtotalPriceEl = document.getElementById('cartSubtotalPrice');
  const grandTotalEl = document.getElementById('cartGrandTotal');
  const totalWeightEl = document.getElementById('cartTotalWeight');
  const totalPrintTimeEl = document.getElementById('cartTotalPrintTime');

  const count = cartItems.length;
  if (navBadge) navBadge.textContent = count;
  if (sideBadge) sideBadge.textContent = count;
  if (countSpan) countSpan.textContent = count;

  if (count === 0) {
    if (emptyView) emptyView.style.display = 'flex';
    if (listContainer) listContainer.style.display = 'none';
    if (subtotalPriceEl) subtotalPriceEl.textContent = '$0.00';
    if (grandTotalEl) grandTotalEl.textContent = '$0.00';
    if (totalWeightEl) totalWeightEl.textContent = '0.0 g';
    if (totalPrintTimeEl) totalPrintTimeEl.textContent = '0h 0m';
    return;
  }

  if (emptyView) emptyView.style.display = 'none';
  if (listContainer) {
    listContainer.style.display = 'flex';
    listContainer.style.flexDirection = 'column';
    listContainer.style.gap = '14px';

    let subtotal = 0;
    let weight = 0;
    listContainer.innerHTML = cartItems.map((item, idx) => {
      subtotal += item.price;
      weight += item.weight;
      return `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:14px; background:rgba(0,0,0,0.3); border-radius:8px; border:1px solid rgba(255,255,255,0.06);">
          <div>
            <div style="font-weight:600; color:#fff; font-size:14px;">${item.name}</div>
            <div style="font-size:11px; color:#94a3b8; font-family:'JetBrains Mono', monospace; margin-top:2px;">
              ${item.material.toUpperCase()} · ${item.color} · ${item.infill}% Infill · ${item.weight}g
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:16px;">
            <span style="font-weight:700; color:#fff; font-family:'JetBrains Mono', monospace;">$${item.price.toFixed(2)}</span>
            <button onclick="removeCartItem(${idx})" style="background:transparent; border:none; color:#ef4444; cursor:pointer; font-size:16px;">✕</button>
          </div>
        </div>
      `;
    }).join('');

    if (subtotalPriceEl) subtotalPriceEl.textContent = '$' + subtotal.toFixed(2);
    if (grandTotalEl) grandTotalEl.textContent = '$' + subtotal.toFixed(2);
    if (totalWeightEl) totalWeightEl.textContent = weight.toFixed(1) + ' g';
    if (totalPrintTimeEl) totalPrintTimeEl.textContent = Math.ceil(weight / 35) + 'h ' + Math.floor((weight % 35) * 1.5) + 'm';
  }
}

window.removeCartItem = function (index) {
  cartItems.splice(index, 1);
  updateCartUI();
  showToast('Removed item from cart');
};

// Hook orderCurrentPrint to add into cart
const origOrderFunc = window.orderCurrentPrint;
window.orderCurrentPrint = function () {
  const massText = document.getElementById('actualMaterialMass')?.textContent || '120.0 g';
  const priceText = document.getElementById('livePriceDisplay')?.textContent || '$32.50';
  const massVal = parseFloat(massText) || 120;
  const priceVal = parseFloat(priceText.replace('$', '')) || 32.5;

  cartItems.push({
    name: (plateItems.length > 0 ? plateItems[0].name : 'Custom 3D CAD Print'),
    material: currentMaterial,
    color: selectedColorHex,
    infill: currentInfill,
    weight: massVal,
    price: priceVal
  });

  updateCartUI();
  showToast('Added build plate to Print Cart ($' + priceVal.toFixed(2) + ')!');
};

window.toggleMobileQuoteStudio = function () {
  const grid = document.getElementById('studioGridExact');
  const btn = document.getElementById('mobileOpenStudioBtn');
  if (!grid || !btn) return;
  const isOpen = grid.classList.toggle('mobile-studio-open');
  btn.textContent = isOpen ? 'Close Quote Studio' : 'Open Quote Studio';
  if (isOpen && typeof handleViewportResize === 'function') {
    setTimeout(handleViewportResize, 80);
  }
};
