// THE PRINT CLUB 3D - DEDICATED MODEL DETAIL PAGE ENGINE
// Pure Vanilla JS + Three.js Interactive 3D Viewer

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
      { user: 'BambuMaker_99', text: 'Printed in Bambu PLA Matte Gray and Pink, tolerances are spot on! Works amazingly for keyboard soldering.' },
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
    downloads: '2,410',
    comments: '58',
    views: '14.2k',
    updatedDate: 'November 11, 2026',
    images: [
      'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800&auto=format&fit=crop&q=80'
    ],
    files: [
      { name: 'Soap_Organizer_Tray', ext: 'STL', size: '2.8 MB', date: 'November 9, 2026' },
      { name: 'Soap_Lid_Embossed', ext: 'STL', size: '4.1 MB', date: 'November 9, 2026' }
    ],
    detailsGuide: 'Printed in Pink Matte PLA. Top layer ironed for silky soap-bar finish.',
    commentsList: [
      { user: 'Tyler_Fan', text: 'First rule of the print club: you must print the soap bar.' }
    ],
    volCm3: 110,
    areaCm2: 210
  },
  'flex-dragon': {
    id: 'flex-dragon',
    title: 'Articulating Flexible Crystal Dragon',
    category: 'Props & Art',
    author: 'MythicForge',
    handle: '@mythic_3d',
    avatar: 'D',
    rating: 4.9,
    reviewsCount: '37 reviews',
    desc: 'High-detail print-in-place articulating dragon with crystal scale ridges. Over 30 interlocking segments printed in a single piece without assembly.',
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
    title: 'Heavy Duty Tactical Quick Clamp Mechanism',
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

let currentModel = null;
let detail3DScene, detail3DCamera, detail3DRenderer, detail3DMeshGroup;
let detail3DInited = false;
let isDetail3DOrbiting = false, isDetail3DPanning = false;
let detail3DStartX = 0, detail3DStartY = 0;
let detail3DTarget = new THREE.Vector3(0, 0, 0);

// INITIALIZATION ON PAGE LOAD
window.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const modelId = urlParams.get('id') || 'soldermate';
  renderModelPage(modelId);
});

// POPULATE MODEL DETAILS
function renderModelPage(modelId) {
  const model = vaultModelsDatabase[modelId] || vaultModelsDatabase['soldermate'];
  currentModel = model;

  // Title and breadcrumbs
  document.title = `${model.title} - The Print Club 3D`;
  document.getElementById('pageBreadcrumbCategory').innerText = model.category;
  document.getElementById('pageBreadcrumbTitle').innerText = model.title;
  document.getElementById('pageModelTitle').innerText = model.title;
  document.getElementById('pageModelDesc').innerText = model.desc;
  document.getElementById('pageReviewsCount').innerText = model.reviewsCount;

  // Creator
  document.getElementById('pageCreatorName').innerText = model.author;
  document.getElementById('pageCreatorHandle').innerText = model.handle;
  document.getElementById('pageCreatorAvatar').innerText = model.avatar;

  // Stats (Clean Text, No Emojis)
  document.getElementById('pageStatLikes').innerText = `Likes: ${model.likes}`;
  document.getElementById('pageStatDownloads').innerText = `Downloads: ${model.downloads}`;
  document.getElementById('pageStatComments').innerText = `Comments: ${model.comments}`;
  document.getElementById('pageStatViews').innerText = `Views: ${model.views}`;
  document.getElementById('pageUpdateDate').innerText = `Updated ${model.updatedDate}`;

  // Image Thumbnails Carousel
  const thumbsContainer = document.getElementById('detailThumbnailsRow');
  thumbsContainer.innerHTML = '';

  model.images.forEach((imgUrl, idx) => {
    const thumb = document.createElement('div');
    thumb.className = `detail-thumb-item ${idx === 0 ? 'active' : ''}`;
    thumb.innerHTML = `<img src="${imgUrl}" alt="${model.title} photo">`;
    thumb.onclick = () => {
      switchDetailMediaMode('photos');
      document.getElementById('detailMainImage').src = imgUrl;
      document.querySelectorAll('.detail-thumb-item').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    };
    thumbsContainer.appendChild(thumb);
  });

  // Dedicated 3D Interactive Thumbnail in Carousel
  const thumb3D = document.createElement('div');
  thumb3D.className = 'detail-thumb-item';
  thumb3D.innerHTML = `
    <div class="detail-thumb-3d-card">
      <span style="font-size:18px;">⬡</span>
      <span>3D VIEW</span>
    </div>
  `;
  thumb3D.onclick = () => {
    switchDetailMediaMode('3d');
    document.querySelectorAll('.detail-thumb-item').forEach(t => t.classList.remove('active'));
    thumb3D.classList.add('active');
  };
  thumbsContainer.appendChild(thumb3D);

  // Set initial main image
  document.getElementById('detailMainImage').src = model.images[0];
  switchDetailMediaMode('photos');

  // Populate Files list (NO EasyPrint button, NO emojis in Download)
  const filesList = document.getElementById('pageFilesListContainer');
  document.getElementById('pageFilesCountBadge').innerText = model.files.length;
  filesList.innerHTML = model.files.map(f => `
    <div class="detail-file-row">
      <div class="detail-file-info-group">
        <div class="detail-file-icon">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
            <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
            <line x1="12" y1="22.08" x2="12" y2="12"/>
          </svg>
        </div>
        <div class="detail-file-meta">
          <div class="detail-file-name">
            <span>${f.name}</span>
            <span class="detail-ext-pill ${f.ext.toLowerCase()}">${f.ext}</span>
          </div>
          <div class="detail-file-sub">${f.size} | ${f.date}</div>
        </div>
      </div>
      <div class="detail-file-actions">
        <button class="btn-file-slice-quote" onclick="openInStudioSlicer()">Slice & Quote</button>
        <button class="btn-file-download-clean" onclick="showToast('Downloading ${f.name}.${f.ext}')">Download</button>
      </div>
    </div>
  `).join('');

  // Details Guide & Comments
  document.getElementById('pageDetailsGuideContent').innerHTML = model.detailsGuide;
  document.getElementById('pageCommentsContent').innerHTML = model.commentsList.map(c => `
    <div class="detail-comment-card">
      <div class="detail-comment-author">@${c.user}</div>
      <div class="detail-comment-body">${c.text}</div>
    </div>
  `).join('');

  // Initialize 3D Viewer Mesh for this model
  setupDetail3DViewer(model);
}

// SWITCH MEDIA MODE: PHOTOS vs INTERACTIVE 3D
window.switchDetailMediaMode = function(mode) {
  const photoContainer = document.getElementById('detailPhotoContainer');
  const threeDContainer = document.getElementById('detail3DContainer');
  const btnPhotos = document.getElementById('btnModePhotos');
  const btn3D = document.getElementById('btnMode3D');

  if (mode === '3d') {
    if (photoContainer) photoContainer.style.display = 'none';
    if (threeDContainer) threeDContainer.style.display = 'block';
    if (btnPhotos) btnPhotos.classList.remove('active');
    if (btn3D) btn3D.classList.add('active');
    onDetail3DResize();
  } else {
    if (photoContainer) photoContainer.style.display = 'block';
    if (threeDContainer) threeDContainer.style.display = 'none';
    if (btnPhotos) btnPhotos.classList.add('active');
    if (btn3D) btn3D.classList.remove('active');
  }
};

// SWITCH BOTTOM TABS (Files, Details, Comments)
window.switchDetailTab = function(tabName) {
  document.querySelectorAll('.detail-nav-tab').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.detail-tab-pane').forEach(p => p.style.display = 'none');

  if (tabName === 'files') {
    event.currentTarget.classList.add('active');
    document.getElementById('paneFiles').style.display = 'block';
  } else if (tabName === 'details') {
    event.currentTarget.classList.add('active');
    document.getElementById('paneDetails').style.display = 'block';
  } else if (tabName === 'comments') {
    event.currentTarget.classList.add('active');
    document.getElementById('paneComments').style.display = 'block';
  }
};

// INTERACTIVE 3D VIEWER
function setupDetail3DViewer(model) {
  const wrap = document.getElementById('detail3DCanvasWrapper');
  if (!wrap) return;

  if (!detail3DInited) {
    detail3DInited = true;

    detail3DScene = new THREE.Scene();

    detail3DCamera = new THREE.PerspectiveCamera(40, wrap.clientWidth / wrap.clientHeight || 1.4, 0.5, 1000);
    detail3DCamera.position.set(50, 45, 60);

    detail3DRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    detail3DRenderer.setSize(wrap.clientWidth || 600, wrap.clientHeight || 420);
    detail3DRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    detail3DRenderer.shadowMap.enabled = true;
    wrap.appendChild(detail3DRenderer.domElement);

    // Studio lighting in 3D viewer
    const amb = new THREE.AmbientLight(0xffffff, 0.95);
    detail3DScene.add(amb);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.4);
    dirLight1.position.set(30, 80, 50);
    detail3DScene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xd95382, 0.8);
    dirLight2.position.set(-50, 40, -40);
    detail3DScene.add(dirLight2);

    // Subtle dark circular turntable platform
    const platformGeo = new THREE.CylinderGeometry(40, 42, 2, 48);
    const platformMat = new THREE.MeshStandardMaterial({ color: 0x0f131a, roughness: 0.9, metalness: 0.1 });
    const platform = new THREE.Mesh(platformGeo, platformMat);
    platform.position.y = -1;
    detail3DScene.add(platform);

    const grid = new THREE.GridHelper(70, 14, 0xd95382, 0x1f2937);
    grid.position.y = 0.05;
    detail3DScene.add(grid);

    detail3DMeshGroup = new THREE.Group();
    detail3DScene.add(detail3DMeshGroup);

    setupDetail3DControls(wrap);

    // Render loop
    function animateDetail3D() {
      requestAnimationFrame(animateDetail3D);
      if (detail3DScene && detail3DCamera && detail3DRenderer) {
        if (!isDetail3DOrbiting && detail3DMeshGroup) {
          detail3DMeshGroup.rotation.y += 0.004;
        }
        detail3DRenderer.render(detail3DScene, detail3DCamera);
      }
    }
    animateDetail3D();
  }

  // Update mesh geometry to match selected model
  if (detail3DMeshGroup) {
    while (detail3DMeshGroup.children.length > 0) {
      detail3DMeshGroup.remove(detail3DMeshGroup.children[0]);
    }

    const geo = createVaultProceduralGeometry(model.title);
    const mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#d95382'),
      roughness: 0.35,
      metalness: 0.25
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    // Center on turntable
    geo.computeBoundingBox();
    const b = geo.boundingBox;
    mesh.position.y = (b.max.y - b.min.y) / 2;

    detail3DMeshGroup.add(mesh);
    detail3DMeshGroup.rotation.set(0, 0, 0);
  }
}

function onDetail3DResize() {
  const wrap = document.getElementById('detail3DCanvasWrapper');
  if (!wrap || !detail3DRenderer || !detail3DCamera) return;
  const w = wrap.clientWidth;
  const h = wrap.clientHeight;
  if (w === 0 || h === 0) return;
  detail3DCamera.aspect = w / h;
  detail3DCamera.updateProjectionMatrix();
  detail3DRenderer.setSize(w, h);
}

window.addEventListener('resize', onDetail3DResize);

function setupDetail3DControls(dom) {
  dom.addEventListener('contextmenu', e => e.preventDefault());

  dom.addEventListener('mousedown', (e) => {
    detail3DStartX = e.clientX;
    detail3DStartY = e.clientY;
    if (e.button === 2) isDetail3DPanning = true;
    else if (e.button === 0) isDetail3DOrbiting = true;
  });

  window.addEventListener('mouseup', () => {
    isDetail3DOrbiting = false;
    isDetail3DPanning = false;
  });

  dom.addEventListener('mousemove', (e) => {
    if (!isDetail3DOrbiting && !isDetail3DPanning) return;
    const dx = e.clientX - detail3DStartX;
    const dy = e.clientY - detail3DStartY;

    if (isDetail3DOrbiting) {
      const rotSpeed = 0.009;
      const x = detail3DCamera.position.x - detail3DTarget.x;
      const z = detail3DCamera.position.z - detail3DTarget.z;
      const cos = Math.cos(dx * rotSpeed);
      const sin = Math.sin(dx * rotSpeed);

      detail3DCamera.position.x = detail3DTarget.x + (x * cos - z * sin);
      detail3DCamera.position.z = detail3DTarget.z + (x * sin + z * cos);
      detail3DCamera.position.y = Math.max(5, Math.min(180, detail3DCamera.position.y + dy * 0.3));
      detail3DCamera.lookAt(detail3DTarget);
    } else if (isDetail3DPanning) {
      detail3DCamera.position.x -= dx * 0.2;
      detail3DCamera.position.y += dy * 0.2;
      detail3DTarget.x -= dx * 0.2;
      detail3DTarget.y += dy * 0.2;
      detail3DCamera.lookAt(detail3DTarget);
    }

    detail3DStartX = e.clientX;
    detail3DStartY = e.clientY;
  });

  dom.addEventListener('wheel', (e) => {
    e.preventDefault();
    const dir = new THREE.Vector3();
    detail3DCamera.getWorldDirection(dir);
    detail3DCamera.position.addScaledVector(dir, -e.deltaY * 0.05);
  }, { passive: false });
}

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

// OPEN IN STUDIO SLICER (NAVIGATE TO SLICER WITH MODEL AUTO-LOADED)
window.openInStudioSlicer = function() {
  if (!currentModel) return;
  window.location.href = `index.html?loadModel=${encodeURIComponent(currentModel.id)}#studio`;
};

window.triggerPageDirectDownload = function() {
  if (!currentModel) return;
  showToast(`Downloading CAD package for "${currentModel.title}" (.STL / .3MF)...`);
};

window.togglePageLike = function(btn) {
  btn.classList.toggle('active');
  let currentLikes = parseInt(currentModel.likes.replace(/,/g, ''), 10) || 871;
  const span = document.getElementById('pageStatLikes');
  if (btn.classList.contains('active')) {
    span.innerText = `Likes: ${currentLikes + 1}`;
    showToast('Added to liked models!');
  } else {
    span.innerText = `Likes: ${currentLikes}`;
  }
};

window.togglePageBookmark = function(btn) {
  btn.classList.toggle('active');
  showToast(btn.classList.contains('active') ? 'Saved to collection!' : 'Removed from collection');
};

window.sharePageModel = function() {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(window.location.href);
    showToast('Model link copied to clipboard!');
  } else {
    showToast('Model link ready to share!');
  }
};

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.innerText = msg;
  toast.classList.add('show');
  setTimeout(() => { toast.classList.remove('show'); }, 3000);
}
