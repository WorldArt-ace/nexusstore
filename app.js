/**
 * VERDANA HOUSE — Interactive ArchViz Building Explorer Engine
 * - 60fps damped-spring camera rig keeping building centered in viewport
 * - Pixel-locked SVG perspective floor polygons & beacons across all 8 folder renders
 * - Smooth cross-dissolve render switching, cursor parallax, drag/wheel zoom
 * - Synchronized Floor Intelligence Drawer, interactive SVG floorplate & suite selector
 */

(function () {
  "use strict";

  const DATA = window.ARCHVIZ_DATA;
  if (!DATA) return;

  // Application State
  const state = {
    activeViewId: "corner", // Starts on 1.jpeg centered building hero
    activeGroup: "orbit",
    selectedFloorId: null,
    hoveredFloorId: null,
    selectedSuiteId: null,
    activeFilter: "all",
    zonesVisible: false,
    lightboxViewId: null,

    // Scene intrinsic + computed base dimensions
    frameW: 1920,
    frameH: 919,

    // 60fps Damped Spring Camera Rig
    camX: 0,
    camY: 0,
    camScale: 1,
    targetX: 0,
    targetY: 0,
    targetScale: 1,
    userZoom: 1,
    userPanX: 0,
    userPanY: 0,

    // Subtle pointer parallax
    parallaxX: 0,
    parallaxY: 0,
    targetParallaxX: 0,
    targetParallaxY: 0,

    // Drag gesture tracking
    isPointerDown: false,
    didDrag: false,
    dragStartX: 0,
    dragStartY: 0,
    panOriginX: 0,
    panOriginY: 0
  };

  // DOM Elements
  const dom = {
    introVeil: document.getElementById("intro-veil"),
    introBar: document.getElementById("intro-progress-bar"),
    viewport: document.getElementById("stage-viewport"),
    cameraRig: document.getElementById("camera-rig"),
    sceneFrame: document.getElementById("scene-frame"),
    imgPrev: document.getElementById("scene-img-prev"),
    imgActive: document.getElementById("scene-img-active"),
    floorSvg: document.getElementById("floor-svg"),
    polygonsGroup: document.getElementById("svg-polygons-group"),
    beaconsGroup: document.getElementById("svg-beacons-group"),

    tooltip: document.getElementById("floor-tooltip"),
    tooltipCode: document.getElementById("tooltip-code"),
    tooltipElev: document.getElementById("tooltip-elev"),
    tooltipTitle: document.getElementById("tooltip-title"),
    tooltipAvail: document.getElementById("tooltip-avail"),

    telemetryCam: document.getElementById("telemetry-cam"),
    telemetrySun: document.getElementById("telemetry-sun"),
    elevationStack: document.getElementById("elevation-stack"),
    cameraStrip: document.getElementById("camera-strip"),
    zoomReadout: document.getElementById("btn-zoom-reset"),

    drawer: document.getElementById("floor-drawer"),
    drawerScroll: document.getElementById("drawer-scroll"),
    drawerCode: document.getElementById("drawer-code"),
    drawerAvailBadge: document.getElementById("drawer-avail-badge"),
    drawerAspect: document.getElementById("drawer-aspect"),
    drawerTitle: document.getElementById("drawer-title"),
    drawerTagline: document.getElementById("drawer-tagline"),
    metricElev: document.getElementById("metric-elev"),
    metricCeiling: document.getElementById("metric-ceiling"),
    metricArea: document.getElementById("metric-area"),
    metricBotanical: document.getElementById("metric-botanical"),
    blueprintSvg: document.getElementById("blueprint-svg"),
    suiteCode: document.getElementById("suite-code"),
    suiteName: document.getElementById("suite-name"),
    suiteStatus: document.getElementById("suite-status"),
    suiteProgram: document.getElementById("suite-program"),
    suiteInternal: document.getElementById("suite-internal"),
    suiteExternal: document.getElementById("suite-external"),
    suitePrice: document.getElementById("suite-price"),
    suiteCtaLabel: document.getElementById("suite-cta-label"),
    drawerDescription: document.getElementById("drawer-description"),
    drawerHighlights: document.getElementById("drawer-highlights"),
    drawerGallery: document.getElementById("drawer-gallery"),
    drawerMaterials: document.getElementById("drawer-materials"),

    btnFloorUp: document.getElementById("btn-floor-up"),
    btnFloorDown: document.getElementById("btn-floor-down"),
    btnToggleZones: document.getElementById("btn-toggle-zones"),

    galleryModal: document.getElementById("gallery-modal"),
    galleryGrid: document.getElementById("gallery-grid"),
    lightboxModal: document.getElementById("lightbox-modal"),
    lightboxImg: document.getElementById("lightbox-img"),
    lightboxCaption: document.getElementById("lightbox-caption"),
    inquiryModal: document.getElementById("inquiry-modal"),
    inquiryForm: document.getElementById("inquiry-form"),
    inquirySubject: document.getElementById("inquiry-subject"),
    inquiryFeedback: document.getElementById("inquiry-feedback")
  };

  // Helpers
  function getView(id) {
    return DATA.views.find((v) => v.id === id) || DATA.views[0];
  }

  function getFloor(id) {
    return DATA.floors.find((f) => f.id === id) || null;
  }

  function floorMatchesFilter(floor, filter) {
    if (filter === "all") return true;
    return floor.category === filter;
  }

  // ---------------------------------------------------------------------------
  // Preload Folder Images & Launch Architectural Scan Sequence
  // ---------------------------------------------------------------------------
  function preloadImages() {
    const orbitViews = DATA.views.filter((v) => v.group === "orbit");
    let loaded = 0;

    const finishIntro = () => {
      dom.introBar.style.width = "100%";
      setTimeout(() => {
        dom.introVeil.classList.add("is-hidden");
        runFloorScanIntro();
      }, 280);
    };

    orbitViews.forEach((v) => {
      const img = new Image();
      img.onload = img.onerror = () => {
        loaded++;
        dom.introBar.style.width = `${Math.round(35 + (loaded / orbitViews.length) * 65)}%`;
        if (loaded >= orbitViews.length) {
          finishIntro();
        }
      };
      img.src = v.src;
    });

    // Warm cache for the 5 close-up detail views in background
    setTimeout(() => {
      DATA.views
        .filter((v) => v.group === "detail")
        .forEach((v) => {
          const img = new Image();
          img.src = v.src;
        });
    }, 600);

    // Fallback safety timer
    setTimeout(() => {
      if (!dom.introVeil.classList.contains("is-hidden")) finishIntro();
    }, 2400);
  }

  // Subtle bottom-to-top golden scan wave across all 7 floors on entry
  function runFloorScanIntro() {
    const reversed = [...DATA.floors].reverse(); // LG -> RF
    reversed.forEach((fl, idx) => {
      setTimeout(() => {
        const poly = dom.polygonsGroup.querySelector(`[data-floor="${fl.id}"]`);
        if (poly) {
          poly.classList.add("is-scanning");
          setTimeout(() => poly.classList.remove("is-scanning"), 340);
        }
      }, idx * 120);
    });
  }

  // ---------------------------------------------------------------------------
  // Responsive Scene Frame Sizing & Centered Camera Target Solver
  // ---------------------------------------------------------------------------
  function updateSceneDimensions() {
    const view = getView(state.activeViewId);
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // On landscape desktop/laptop, cover full viewport cleanly while keeping building centered;
    // on portrait screens, constrain width so the entire building fits comfortably for touch.
    const coverScale = Math.max(vw / view.width, vh / view.height);
    const portraitFitScale = (vw * 1.24) / view.width;
    const baseScale = vw / vh < 1.15 ? Math.min(coverScale, Math.max(portraitFitScale, (vh * 0.62) / view.height)) : coverScale;

    state.frameW = Math.round(view.width * baseScale);
    state.frameH = Math.round(view.height * baseScale);

    dom.sceneFrame.style.width = `${state.frameW}px`;
    dom.sceneFrame.style.height = `${state.frameH}px`;
    dom.floorSvg.setAttribute("viewBox", `0 0 ${view.width} ${view.height}`);

    computeCameraTargets();
  }

  function computeCameraTargets() {
    const view = getView(state.activeViewId);
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isMobile = vw <= 860;

    // Base centering offset so the building mass itself sits dead-center in the open stage
    // Account slightly for the left elevation stack on wide screens (+36px right shift)
    const leftNavBalance = vw > 960 ? 34 : 0;
    let baseOffsetX = view.centerBiasX * state.frameW + leftNavBalance;
    let baseOffsetY = view.centerBiasY * state.frameH;
    let focusScale = (view.defaultScale || 1.02) * state.userZoom;

    // If a floor is selected and drawer is open, smoothly center that floor in the visible canvas!
    if (state.selectedFloorId && view.zones[state.selectedFloorId]) {
      const anchor = view.zones[state.selectedFloorId].anchor;
      const normX = anchor.x / view.width - 0.5; // -0.5 .. +0.5
      const normY = anchor.y / view.height - 0.5;

      if (!isMobile) {
        const drawerW = 465;
        const openCenterShiftX = -drawerW * 0.44;
        focusScale = Math.max(focusScale, 1.14 * state.userZoom);
        baseOffsetX = openCenterShiftX - normX * state.frameW * 0.38 + leftNavBalance * 0.5;
        baseOffsetY = -normY * state.frameH * 0.28;
      } else {
        // Mobile bottom sheet covers bottom 68vh -> lift building into top half
        focusScale = Math.max(focusScale, 1.12 * state.userZoom);
        baseOffsetX = -normX * state.frameW * 0.35;
        baseOffsetY = -vh * 0.22 - normY * state.frameH * 0.25;
      }
    }

    // Clamp pan so scene edges remain graceful
    const maxPanX = Math.max(180, (state.frameW * focusScale - vw) * 0.55 + 220);
    const maxPanY = Math.max(140, (state.frameH * focusScale - vh) * 0.55 + 180);

    state.targetScale = Math.min(2.6, Math.max(0.85, focusScale));
    state.targetX = Math.max(-maxPanX, Math.min(maxPanX, baseOffsetX + state.userPanX));
    state.targetY = Math.max(-maxPanY, Math.min(maxPanY, baseOffsetY + state.userPanY));

    dom.zoomReadout.textContent = `${Math.round(state.targetScale * 100)}%`;
  }

  // 60fps Damped Spring Animation Loop
  function animateCamera() {
    const spring = 0.11;
    const parallaxLerp = 0.08;

    state.camX += (state.targetX - state.camX) * spring;
    state.camY += (state.targetY - state.camY) * spring;
    state.camScale += (state.targetScale - state.camScale) * spring;

    state.parallaxX += (state.targetParallaxX - state.parallaxX) * parallaxLerp;
    state.parallaxY += (state.targetParallaxY - state.parallaxY) * parallaxLerp;

    const finalX = (state.camX + state.parallaxX).toFixed(2);
    const finalY = (state.camY + state.parallaxY).toFixed(2);
    const finalS = state.camScale.toFixed(4);

    dom.cameraRig.style.transform = `translate3d(${finalX}px, ${finalY}px, 0) scale(${finalS})`;
    requestAnimationFrame(animateCamera);
  }

  // ---------------------------------------------------------------------------
  // Render Interactive SVG Floor Polygons & Beacons for Active View
  // ---------------------------------------------------------------------------
  function renderFloorOverlay() {
    const view = getView(state.activeViewId);
    const svgNS = "http://www.w3.org/2000/svg";

    dom.polygonsGroup.innerHTML = "";
    dom.beaconsGroup.innerHTML = "";

    DATA.floors.forEach((floor) => {
      const zone = view.zones[floor.id];
      if (!zone) return;

      // 1. Perspective Floor Polygon
      const poly = document.createElementNS(svgNS, "polygon");
      poly.setAttribute("points", zone.pts);
      poly.setAttribute("class", "floor-poly");
      poly.setAttribute("data-floor", floor.id);
      poly.setAttribute("tabindex", "0");
      poly.setAttribute("role", "button");
      poly.setAttribute("aria-label", `${floor.numberLabel}: ${floor.name}. ${floor.availabilityLabel}`);

      poly.addEventListener("pointerenter", (e) => handleFloorHover(floor.id, e));
      poly.addEventListener("pointermove", (e) => moveTooltip(e));
      poly.addEventListener("pointerleave", () => handleFloorHover(null));
      poly.addEventListener("click", (e) => {
        if (state.didDrag) return;
        e.stopPropagation();
        selectFloor(floor.id);
      });
      poly.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectFloor(floor.id);
        }
      });

      dom.polygonsGroup.appendChild(poly);

      // 2. Architectural Floor Beacon Pill
      if (zone.anchor) {
        const g = document.createElementNS(svgNS, "g");
        g.setAttribute("class", "floor-beacon");
        g.setAttribute("data-floor", floor.id);
        g.setAttribute("transform", `translate(${zone.anchor.x}, ${zone.anchor.y})`);

        const ring = document.createElementNS(svgNS, "circle");
        ring.setAttribute("class", "beacon-ring");
        ring.setAttribute("cx", "-22");
        ring.setAttribute("cy", "0");
        ring.setAttribute("r", "7");

        const pill = document.createElementNS(svgNS, "rect");
        pill.setAttribute("class", "beacon-pill");
        pill.setAttribute("x", "-38");
        pill.setAttribute("y", "-17");
        pill.setAttribute("width", "78");
        pill.setAttribute("height", "34");
        pill.setAttribute("rx", "17");

        const dot = document.createElementNS(svgNS, "circle");
        dot.setAttribute("class", "beacon-dot");
        dot.setAttribute("cx", "-22");
        dot.setAttribute("cy", "0");
        dot.setAttribute("r", "4.5");

        const label = document.createElementNS(svgNS, "text");
        label.setAttribute("class", "beacon-text");
        label.setAttribute("x", "8");
        label.setAttribute("y", "0");
        label.setAttribute("text-anchor", "middle");
        label.textContent = floor.code;

        g.appendChild(ring);
        g.appendChild(pill);
        g.appendChild(dot);
        g.appendChild(label);

        g.addEventListener("pointerenter", (e) => handleFloorHover(floor.id, e));
        g.addEventListener("pointermove", (e) => moveTooltip(e));
        g.addEventListener("pointerleave", () => handleFloorHover(null));
        g.addEventListener("click", (e) => {
          if (state.didDrag) return;
          e.stopPropagation();
          selectFloor(floor.id);
        });

        dom.beaconsGroup.appendChild(g);
      }
    });

    syncFloorVisualStates();
  }

  // Synchronize hover, active selection, filter lens, and left elevation stack
  function syncFloorVisualStates() {
    dom.floorSvg.classList.toggle("zones-visible", state.zonesVisible);

    DATA.floors.forEach((floor) => {
      const isHovered = state.hoveredFloorId === floor.id;
      const isActive = state.selectedFloorId === floor.id;
      const matchesFilter = floorMatchesFilter(floor, state.activeFilter);
      const filterActive = state.activeFilter !== "all";

      const poly = dom.polygonsGroup.querySelector(`[data-floor="${floor.id}"]`);
      if (poly) {
        poly.classList.toggle("is-hovered", isHovered);
        poly.classList.toggle("is-active", isActive);
        poly.classList.toggle("is-filter-match", filterActive && matchesFilter);
        poly.classList.toggle("is-filter-dimmed", filterActive && !matchesFilter);
      }

      const beacon = dom.beaconsGroup.querySelector(`[data-floor="${floor.id}"]`);
      if (beacon) {
        beacon.classList.toggle("is-hovered", isHovered);
        beacon.classList.toggle("is-active", isActive);
        beacon.classList.toggle("is-filter-dimmed", filterActive && !matchesFilter);
      }

      const stackBtn = dom.elevationStack.querySelector(`[data-floor="${floor.id}"]`);
      if (stackBtn) {
        stackBtn.classList.toggle("is-hovered", isHovered);
        stackBtn.classList.toggle("is-active", isActive);
        stackBtn.classList.toggle("is-dimmed", filterActive && !matchesFilter);
        stackBtn.setAttribute("aria-selected", isActive ? "true" : "false");
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Hover Tooltip & Floor Touch Selection
  // ---------------------------------------------------------------------------
  function handleFloorHover(floorId, event) {
    state.hoveredFloorId = floorId;
    dom.viewport.classList.toggle("is-hovering-floor", Boolean(floorId));

    if (floorId) {
      const floor = getFloor(floorId);
      if (floor) {
        dom.tooltipCode.textContent = floor.numberLabel;
        dom.tooltipElev.textContent = floor.elevation;
        dom.tooltipTitle.textContent = floor.name;
        dom.tooltipAvail.textContent = floor.availabilityLabel;
        dom.tooltip.classList.add("is-visible");
        dom.tooltip.setAttribute("aria-hidden", "false");
        if (event) moveTooltip(event);
      }
    } else {
      dom.tooltip.classList.remove("is-visible");
      dom.tooltip.setAttribute("aria-hidden", "true");
    }

    syncFloorVisualStates();
  }

  function moveTooltip(event) {
    if (!state.hoveredFloorId || event.pointerType === "touch") {
      dom.tooltip.classList.remove("is-visible");
      return;
    }
    const pad = 18;
    const rectW = 248;
    const rectH = 104;
    const rightLimit =
      state.selectedFloorId && window.innerWidth > 860
        ? window.innerWidth - 480
        : window.innerWidth - 16;
    let x = event.clientX + pad;
    let y = event.clientY - rectH * 0.5;

    if (x + rectW > rightLimit) x = event.clientX - rectW - pad;
    if (y < 76) y = 76;
    if (y + rectH > window.innerHeight - 90) y = window.innerHeight - rectH - 90;

    dom.tooltip.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
  }

  function selectFloor(floorId) {
    const floor = getFloor(floorId);
    if (!floor) return;

    // If current view is a close-up that does not contain this floor, smoothly transition to a full-building view that showcases it
    const currentView = getView(state.activeViewId);
    if (!currentView.zones[floorId]) {
      const bestOrbit = floorId === "RF" ? "aerial" : "corner";
      switchView(bestOrbit, floorId);
      return;
    }

    const wasAlreadyOpen = Boolean(state.selectedFloorId);
    state.selectedFloorId = floorId;
    state.selectedSuiteId = floor.planSuites[0] ? floor.planSuites[0].id : null;

    document.body.classList.add("drawer-open");
    dom.drawer.classList.add("is-open");
    dom.drawer.setAttribute("aria-hidden", "false");

    populateFloorDrawer(floor, wasAlreadyOpen);
    syncFloorVisualStates();
    computeCameraTargets();
  }

  function closeFloorDrawer() {
    state.selectedFloorId = null;
    document.body.classList.remove("drawer-open");
    dom.drawer.classList.remove("is-open");
    dom.drawer.setAttribute("aria-hidden", "true");
    syncFloorVisualStates();
    computeCameraTargets();
  }

  // ---------------------------------------------------------------------------
  // Populate Floor Intelligence Drawer & Interactive Blueprint SVG
  // ---------------------------------------------------------------------------
  function populateFloorDrawer(floor, animateSwitch) {
    if (animateSwitch) {
      dom.drawerScroll.classList.remove("is-switching");
      void dom.drawerScroll.offsetWidth;
      dom.drawerScroll.classList.add("is-switching");
    }

    const idx = DATA.floors.findIndex((f) => f.id === floor.id);
    dom.btnFloorUp.disabled = idx <= 0;
    dom.btnFloorDown.disabled = idx >= DATA.floors.length - 1;

    dom.drawerCode.textContent = floor.numberLabel;
    dom.drawerAvailBadge.textContent = floor.availabilityLabel;
    dom.drawerAspect.textContent = floor.aspect;
    dom.drawerTitle.textContent = floor.name;
    dom.drawerTagline.textContent = floor.tagline;

    dom.metricElev.textContent = floor.elevation;
    dom.metricCeiling.textContent = floor.ceilingHeight;
    dom.metricArea.textContent = floor.areaRange;
    dom.metricBotanical.textContent = floor.botanicalEdge;

    dom.drawerDescription.textContent = floor.description;

    // Highlights
    dom.drawerHighlights.innerHTML = floor.highlights
      .map((item) => `<li>${item}</li>`)
      .join("");

    // Interactive SVG Floorplate Schematic
    renderBlueprintSchematic(floor);

    // Selected Suite card
    const activeSuite =
      floor.planSuites.find((s) => s.id === state.selectedSuiteId) || floor.planSuites[0];
    if (activeSuite) updateSuiteCard(floor, activeSuite);

    // Curated Floor Close-Up Folder Renders
    dom.drawerGallery.innerHTML = "";
    floor.gallery.forEach((item) => {
      const card = document.createElement("div");
      card.className = "floor-photo-card";
      card.innerHTML = `
        <img class="floor-photo-thumb" src="${item.src}" alt="${item.caption}" loading="lazy" />
        <div class="floor-photo-info">
          <p class="floor-photo-caption">${item.caption}</p>
          <div class="floor-photo-actions">
            <button type="button" class="mini-action-btn" data-stage-view="${item.viewId}">Load in Stage</button>
            <button type="button" class="mini-action-btn" data-expand-view="${item.viewId}">Full-Res Zoom</button>
          </div>
        </div>
      `;
      card.querySelector(".floor-photo-thumb").addEventListener("click", () => {
        openLightbox(item.viewId, item.caption);
      });
      card.querySelector("[data-stage-view]").addEventListener("click", () => {
        switchView(item.viewId, floor.id);
      });
      card.querySelector("[data-expand-view]").addEventListener("click", () => {
        openLightbox(item.viewId, item.caption);
      });
      dom.drawerGallery.appendChild(card);
    });

    // Materiality Palette
    dom.drawerMaterials.innerHTML = floor.materials
      .map(
        (m) => `
        <div class="material-chip">
          <span class="material-swatch" style="background:${m.tone}"></span>
          <div class="material-text">
            <strong>${m.name}</strong>
            <span>${m.note}</span>
          </div>
        </div>
      `
      )
      .join("");
  }

  function renderBlueprintSchematic(floor) {
    const svgNS = "http://www.w3.org/2000/svg";
    dom.blueprintSvg.innerHTML = "";

    // Outer architectural perimeter planter slab
    const outer = document.createElementNS(svgNS, "rect");
    outer.setAttribute("x", "10");
    outer.setAttribute("y", "10");
    outer.setAttribute("width", "380");
    outer.setAttribute("height", "198");
    outer.setAttribute("rx", "12");
    outer.setAttribute("fill", "none");
    outer.setAttribute("stroke", "rgba(132, 173, 130, 0.35)");
    outer.setAttribute("stroke-width", "1.2");
    outer.setAttribute("stroke-dasharray", "5 4");
    dom.blueprintSvg.appendChild(outer);

    // Central lift & stair core indicator
    const core = document.createElementNS(svgNS, "rect");
    core.setAttribute("x", "172");
    core.setAttribute("y", "92");
    core.setAttribute("width", "56");
    core.setAttribute("height", "36");
    core.setAttribute("rx", "3");
    core.setAttribute("fill", "rgba(255,255,255,0.03)");
    core.setAttribute("stroke", "rgba(255,255,255,0.14)");
    dom.blueprintSvg.appendChild(core);

    floor.planSuites.forEach((suite) => {
      const g = document.createElementNS(svgNS, "g");
      const isSelected = suite.id === state.selectedSuiteId;
      g.setAttribute("class", `plan-suite-group${isSelected ? " is-selected" : ""}`);
      g.setAttribute("data-suite", suite.id);

      const rect = document.createElementNS(svgNS, "rect");
      rect.setAttribute("class", "plan-suite-rect");
      rect.setAttribute("x", suite.rect.x);
      rect.setAttribute("y", suite.rect.y);
      rect.setAttribute("width", suite.rect.w);
      rect.setAttribute("height", suite.rect.h);
      rect.setAttribute("rx", "7");

      const cx = suite.rect.x + suite.rect.w / 2;
      const cy = suite.rect.y + suite.rect.h / 2;

      const tCode = document.createElementNS(svgNS, "text");
      tCode.setAttribute("class", "plan-suite-code");
      tCode.setAttribute("x", cx);
      tCode.setAttribute("y", cy - 15);
      tCode.setAttribute("text-anchor", "middle");
      tCode.textContent = suite.code;

      const tBeds = document.createElementNS(svgNS, "text");
      tBeds.setAttribute("class", "plan-suite-beds");
      tBeds.setAttribute("x", cx);
      tBeds.setAttribute("y", cy + 2);
      tBeds.setAttribute("text-anchor", "middle");
      tBeds.textContent = suite.beds;

      const tSqm = document.createElementNS(svgNS, "text");
      tSqm.setAttribute("class", "plan-suite-sqm");
      tSqm.setAttribute("x", cx);
      tSqm.setAttribute("y", cy + 18);
      tSqm.setAttribute("text-anchor", "middle");
      const totalArea = suite.internalSqm + suite.externalSqm;
      tSqm.textContent = `${totalArea} m²`;

      g.appendChild(rect);
      g.appendChild(tCode);
      g.appendChild(tBeds);
      g.appendChild(tSqm);

      g.addEventListener("click", () => {
        state.selectedSuiteId = suite.id;
        dom.blueprintSvg.querySelectorAll(".plan-suite-group").forEach((el) => {
          el.classList.toggle("is-selected", el.getAttribute("data-suite") === suite.id);
        });
        updateSuiteCard(floor, suite);
      });

      dom.blueprintSvg.appendChild(g);
    });
  }

  function updateSuiteCard(floor, suite) {
    dom.suiteCode.textContent = `${floor.numberLabel} · ${suite.code}`;
    dom.suiteName.textContent = suite.name;
    dom.suiteStatus.textContent = suite.status;
    dom.suiteStatus.classList.toggle(
      "is-reserved",
      suite.status.toLowerCase().includes("reserved")
    );
    dom.suiteProgram.textContent = `${suite.beds} · ${suite.baths}`;
    dom.suiteInternal.textContent = suite.internalSqm ? `${suite.internalSqm} m²` : "Open";
    dom.suiteExternal.textContent = suite.externalSqm ? `${suite.externalSqm} m²` : "—";
    dom.suitePrice.textContent = suite.price;
    dom.suiteCtaLabel.textContent = suite.code;
  }

  // ---------------------------------------------------------------------------
  // Smooth Multi-Angle Camera Switching (All 8 Folder Renders)
  // ---------------------------------------------------------------------------
  function switchView(viewId, preserveFloorId) {
    const nextView = getView(viewId);
    if (!nextView) return;

    const currentView = getView(state.activeViewId);
    const viewChanged = currentView.id !== nextView.id;

    state.activeViewId = nextView.id;
    state.activeGroup = nextView.group;
    state.userPanX = 0;
    state.userPanY = 0;
    state.userZoom = 1;

    // Sync group tab & camera strip
    document.querySelectorAll(".mode-tab").forEach((tab) => {
      const active = tab.getAttribute("data-group") === state.activeGroup;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
    renderCameraStrip();

    // Update top telemetry bar
    dom.telemetryCam.textContent = `CAM ${nextView.num} · ${nextView.name.toUpperCase()}`;
    dom.telemetrySun.textContent = `${nextView.timeLabel.toUpperCase()} · ${nextView.compass}`;

    // Cross-dissolve render buffer smoothly
    if (viewChanged) {
      dom.imgPrev.src = currentView.src;
      dom.imgPrev.style.opacity = "1";
      dom.imgActive.classList.add("is-crossfading");

      const loader = new Image();
      loader.onload = () => {
        dom.imgActive.src = nextView.src;
        dom.imgActive.alt = `Verdana House — ${nextView.name}`;
        updateSceneDimensions();
        renderFloorOverlay();

        // Subtle camera settle motion
        state.camScale = state.targetScale * 1.035;
        requestAnimationFrame(() => {
          dom.imgActive.classList.remove("is-crossfading");
          setTimeout(() => {
            dom.imgPrev.style.opacity = "0";
          }, 560);
        });
      };
      loader.src = nextView.src;
    }

    // Preserve or clear selected floor depending on visibility in the new view
    const desiredFloor = preserveFloorId !== undefined ? preserveFloorId : state.selectedFloorId;
    if (desiredFloor && nextView.zones[desiredFloor]) {
      state.selectedFloorId = desiredFloor;
      const fl = getFloor(desiredFloor);
      if (fl && !dom.drawer.classList.contains("is-open")) {
        selectFloor(desiredFloor);
      } else {
        syncFloorVisualStates();
        computeCameraTargets();
      }
    } else if (desiredFloor && !nextView.zones[desiredFloor]) {
      closeFloorDrawer();
    } else {
      computeCameraTargets();
    }
  }

  // ---------------------------------------------------------------------------
  // Build Left Elevation Stack, Bottom Camera Strip & 8-Render Archive Grid
  // ---------------------------------------------------------------------------
  function renderElevationStack() {
    dom.elevationStack.innerHTML = "";
    DATA.floors.forEach((floor) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "elev-item";
      btn.setAttribute("data-floor", floor.id);
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", "false");

      const isAmenity = floor.category === "amenities";
      btn.innerHTML = `
        <div class="elev-item-left">
          <span class="elev-code">${floor.code}</span>
          <span class="elev-name">${floor.shortLabel}</span>
        </div>
        <span class="elev-dot${isAmenity ? " is-amenity" : ""}" title="${floor.availabilityLabel}"></span>
      `;

      btn.addEventListener("pointerenter", () => handleFloorHover(floor.id));
      btn.addEventListener("pointerleave", () => handleFloorHover(null));
      btn.addEventListener("click", () => selectFloor(floor.id));
      dom.elevationStack.appendChild(btn);
    });
  }

  function renderCameraStrip() {
    dom.cameraStrip.innerHTML = "";
    const views = DATA.views.filter((v) => v.group === state.activeGroup);
    views.forEach((v) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cam-btn${v.id === state.activeViewId ? " is-active" : ""}`;
      btn.innerHTML = `
        <img class="cam-thumb" src="${v.src}" alt="${v.shortName}" />
        <div class="cam-meta">
          <span class="cam-num">CAM ${v.num}</span>
          <span class="cam-label">${v.shortName}</span>
        </div>
      `;
      btn.addEventListener("click", () => switchView(v.id));
      dom.cameraStrip.appendChild(btn);
    });
  }

  function renderGalleryArchive() {
    dom.galleryGrid.innerHTML = "";
    DATA.views.forEach((v) => {
      const floorCount = Object.keys(v.zones).length;
      const card = document.createElement("article");
      card.className = "gallery-item";
      card.innerHTML = `
        <img src="${v.src}" alt="${v.name}" loading="lazy" />
        <div class="gallery-item-body">
          <div class="gallery-item-top">
            <span>CAM ${v.num} · ${v.group === "orbit" ? "3D ORBIT" : "FACADE STUDY"}</span>
            <span>${floorCount} FLOORS MAPPED</span>
          </div>
          <h3 class="gallery-item-title">${v.name}</h3>
          <div class="gallery-item-btns">
            <button type="button" class="mini-action-btn" data-open-stage="${v.id}">Explore Floors in Stage</button>
            <button type="button" class="mini-action-btn" data-open-zoom="${v.id}">Full-Res Inspect</button>
          </div>
        </div>
      `;
      card.querySelector("img").addEventListener("click", () => openLightbox(v.id, v.name));
      card.querySelector("[data-open-stage]").addEventListener("click", () => {
        closeGalleryModal();
        switchView(v.id);
      });
      card.querySelector("[data-open-zoom]").addEventListener("click", () => {
        openLightbox(v.id, `${v.name} (${v.timeLabel})`);
      });
      dom.galleryGrid.appendChild(card);
    });
  }

  // ---------------------------------------------------------------------------
  // Modals: Gallery, Lightbox, Private Inquiry
  // ---------------------------------------------------------------------------
  function openGalleryModal() {
    dom.galleryModal.classList.add("is-open");
    dom.galleryModal.setAttribute("aria-hidden", "false");
  }

  function closeGalleryModal() {
    dom.galleryModal.classList.remove("is-open");
    dom.galleryModal.setAttribute("aria-hidden", "true");
  }

  function openLightbox(viewId, caption) {
    const view = getView(viewId);
    state.lightboxViewId = view.id;
    dom.lightboxImg.src = view.src;
    dom.lightboxCaption.textContent = caption || `${view.name} — ${view.timeLabel}`;
    dom.lightboxModal.classList.add("is-open");
    dom.lightboxModal.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    dom.lightboxModal.classList.remove("is-open");
    dom.lightboxModal.setAttribute("aria-hidden", "true");
  }

  function openInquiryModal(subjectText) {
    dom.inquiryFeedback.textContent = "";
    dom.inquirySubject.value = subjectText || "Verdana House — Full Building Architectural Dossier";
    dom.inquiryModal.classList.add("is-open");
    dom.inquiryModal.setAttribute("aria-hidden", "false");
  }

  function closeInquiryModal() {
    dom.inquiryModal.classList.remove("is-open");
    dom.inquiryModal.setAttribute("aria-hidden", "true");
  }

  // ---------------------------------------------------------------------------
  // Stage Interactions: Wheel Zoom, Drag Pan, Subtle Parallax & Keyboard
  // ---------------------------------------------------------------------------
  function bindEvents() {
    window.addEventListener("resize", updateSceneDimensions);

    // Subtle cursor parallax + drag-to-pan when zoomed
    dom.viewport.addEventListener("pointermove", (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      // Gentle damped parallax (±7px) so floor clicking stays rock-solid
      state.targetParallaxX = -nx * 7;
      state.targetParallaxY = -ny * 5;

      if (state.isPointerDown) {
        const dx = e.clientX - state.dragStartX;
        const dy = e.clientY - state.dragStartY;
        if (Math.hypot(dx, dy) > 6) {
          state.didDrag = true;
          dom.viewport.classList.add("is-dragging");
        }
        if (state.didDrag) {
          state.userPanX = state.panOriginX + dx;
          state.userPanY = state.panOriginY + dy;
          computeCameraTargets();
        }
      }
    });

    dom.viewport.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      state.isPointerDown = true;
      state.didDrag = false;
      state.dragStartX = e.clientX;
      state.dragStartY = e.clientY;
      state.panOriginX = state.userPanX;
      state.panOriginY = state.userPanY;
    });

    window.addEventListener("pointerup", () => {
      state.isPointerDown = false;
      dom.viewport.classList.remove("is-dragging");
      setTimeout(() => {
        state.didDrag = false;
      }, 40);
    });

    // Clicking empty background outside building closes open floor drawer cleanly
    dom.viewport.addEventListener("click", (e) => {
      if (state.didDrag) return;
      const hitFloor = e.target.closest("[data-floor]");
      if (!hitFloor && state.selectedFloorId) {
        closeFloorDrawer();
      }
    });

    // Smooth wheel zoom centered around stage
    dom.viewport.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        const delta = -e.deltaY * 0.0011;
        state.userZoom = Math.min(2.2, Math.max(0.88, state.userZoom + delta));
        if (Math.abs(state.userZoom - 1) < 0.04) {
          state.userPanX *= 0.8;
          state.userPanY *= 0.8;
        }
        computeCameraTargets();
      },
      { passive: false }
    );

    // Zoom buttons & Reset Center
    document.getElementById("btn-zoom-in").addEventListener("click", () => {
      state.userZoom = Math.min(2.2, state.userZoom + 0.18);
      computeCameraTargets();
    });

    document.getElementById("btn-zoom-out").addEventListener("click", () => {
      state.userZoom = Math.max(0.88, state.userZoom - 0.18);
      computeCameraTargets();
    });

    const resetStageCenter = () => {
      state.userZoom = 1;
      state.userPanX = 0;
      state.userPanY = 0;
      closeFloorDrawer();
      computeCameraTargets();
    };
    dom.zoomReadout.addEventListener("click", resetStageCenter);
    document.getElementById("btn-reset-home").addEventListener("click", () => {
      resetStageCenter();
      if (state.activeGroup !== "orbit") switchView("corner", null);
    });

    // Bottom Dock View Group Tabs (3D Building Orbit vs Facade Close-Ups)
    document.querySelectorAll(".mode-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const group = tab.getAttribute("data-group");
        if (group === state.activeGroup) return;
        state.activeGroup = group;
        const firstInGroup = DATA.views.find((v) => v.group === group);
        if (firstInGroup) switchView(firstInGroup.id);
      });
    });

    // Top Filter Pills
    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.activeFilter = pill.getAttribute("data-filter");
        document.querySelectorAll(".filter-pill").forEach((p) => {
          p.classList.toggle("is-active", p === pill);
        });
        syncFloorVisualStates();
      });
    });

    // Toggle All Floor Zones X-Ray
    dom.btnToggleZones.addEventListener("click", () => {
      state.zonesVisible = !state.zonesVisible;
      dom.btnToggleZones.setAttribute("aria-pressed", state.zonesVisible ? "true" : "false");
      syncFloorVisualStates();
    });

    // Drawer Controls (Up / Down Floor Stepper & Close)
    document.getElementById("btn-close-drawer").addEventListener("click", closeFloorDrawer);
    dom.btnFloorUp.addEventListener("click", () => stepFloor(-1));
    dom.btnFloorDown.addEventListener("click", () => stepFloor(1));

    // Suite Inquiry CTA
    document.getElementById("btn-inquire-suite").addEventListener("click", () => {
      const floor = getFloor(state.selectedFloorId);
      const suite =
        floor &&
        (floor.planSuites.find((s) => s.id === state.selectedSuiteId) || floor.planSuites[0]);
      const label =
        floor && suite
          ? `${floor.numberLabel} (${floor.name}) — ${suite.code}: ${suite.name}`
          : "Verdana House — Private Viewing";
      openInquiryModal(label);
    });

    // Top Header Gallery & Inquiry Modals
    document.getElementById("btn-open-gallery").addEventListener("click", openGalleryModal);
    document.getElementById("btn-close-gallery").addEventListener("click", closeGalleryModal);
    dom.galleryModal.addEventListener("click", (e) => {
      if (e.target === dom.galleryModal) closeGalleryModal();
    });

    document.getElementById("btn-close-lightbox").addEventListener("click", closeLightbox);
    document.getElementById("btn-lightbox-stage").addEventListener("click", () => {
      const targetId = state.lightboxViewId;
      closeLightbox();
      closeGalleryModal();
      if (targetId) switchView(targetId);
    });
    dom.lightboxModal.addEventListener("click", (e) => {
      if (e.target === dom.lightboxModal) closeLightbox();
    });

    document.getElementById("btn-open-inquiry").addEventListener("click", () => {
      const floor = getFloor(state.selectedFloorId);
      openInquiryModal(
        floor ? `${floor.numberLabel} — ${floor.name} Dossier` : "Verdana House — Private Viewing"
      );
    });
    document.getElementById("btn-close-inquiry").addEventListener("click", closeInquiryModal);
    dom.inquiryModal.addEventListener("click", (e) => {
      if (e.target === dom.inquiryModal) closeInquiryModal();
    });

    dom.inquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("inquiry-name").value.trim();
      dom.inquiryFeedback.textContent = `Thank you, ${name || "Guest"}. Your architectural dossier & private appointment request have been registered.`;
      setTimeout(() => {
        closeInquiryModal();
        dom.inquiryForm.reset();
      }, 1700);
    });

    // Keyboard Navigation (Up/Down floors, Z zones, G gallery, 1-3 orbit views, Esc close)
    window.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;

      if (e.key === "Escape") {
        if (dom.lightboxModal.classList.contains("is-open")) return closeLightbox();
        if (dom.galleryModal.classList.contains("is-open")) return closeGalleryModal();
        if (dom.inquiryModal.classList.contains("is-open")) return closeInquiryModal();
        if (state.selectedFloorId) return closeFloorDrawer();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        stepFloor(-1);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        stepFloor(1);
      } else if (e.key === "z" || e.key === "Z") {
        dom.btnToggleZones.click();
      } else if (e.key === "g" || e.key === "G") {
        if (dom.galleryModal.classList.contains("is-open")) closeGalleryModal();
        else openGalleryModal();
      } else if (e.key === "1") {
        switchView("corner");
      } else if (e.key === "2") {
        switchView("elevation");
      } else if (e.key === "3") {
        switchView("aerial");
      }
    });
  }

  function stepFloor(direction) {
    if (!state.selectedFloorId) {
      selectFloor(direction < 0 ? "LG" : "L2");
      return;
    }
    const idx = DATA.floors.findIndex((f) => f.id === state.selectedFloorId);
    const nextIdx = idx + direction;
    if (nextIdx >= 0 && nextIdx < DATA.floors.length) {
      selectFloor(DATA.floors[nextIdx].id);
    }
  }

  // ---------------------------------------------------------------------------
  // Initialize Explorer
  // ---------------------------------------------------------------------------
  function init() {
    renderElevationStack();
    renderCameraStrip();
    renderGalleryArchive();
    updateSceneDimensions();
    renderFloorOverlay();

    // Snap initial camera directly to centered target on frame 1
    state.camX = state.targetX;
    state.camY = state.targetY;
    state.camScale = state.targetScale;

    bindEvents();
    requestAnimationFrame(animateCamera);
    preloadImages();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
