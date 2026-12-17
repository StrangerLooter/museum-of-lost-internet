# 13 — Responsive Design & Accessibility Strategy (WCAG 2.2 AA)

## 1. WCAG 2.2 Level AA Compliance (55 Success Criteria)

The museum targets full **WCAG 2.2 AA** conformance, including all **6 new Level A/AA criteria**:
- **2.4.11 Focus Not Obscured (Minimum) (AA)**: Sticky headers/footers must never completely cover focused elements (`scroll-margin-top` enforced on anchor/focus targets).
- **2.5.7 Dragging Movements (AA)**: Timeline scrubbers and 3D orbit controls must provide single-pointer click/tap alternatives (e.g., Next/Prev era buttons, zoom/rotate buttons).
- **2.5.8 Target Size (Minimum) (AA)**: All interactive controls must be `>= 24x24 CSS px` (aim for `44x44px` on touchscreens).
- **3.2.6 Consistent Help (A)**: Help/Sources/Takedown links remain in consistent header/footer positions across all routes.
- **3.3.7 Redundant Entry (A)**: Contributor forms preserve previously entered metadata across steps.
- **3.3.8 Accessible Authentication (Minimum) (AA)**: Support password managers, copy-paste, and email magic links/OAuth—no cognitive puzzle CAPTCHAs.

---

## 2. Accessible 3D & Responsive Adaptation

- **3D Canvas Alternatives**: Every 3D room (`/museum`) has an equivalent semantic HTML `<nav>` / card-list view. Screen readers receive `aria-hidden="true"` on decorative WebGL canvases and interact with clean DOM controls.
- **Keyboard & Focus Management**: Skip-to-content link, roving tabindex on timeline items, Escape key closes modals/drawers and restores focus to trigger.
- **Reduced Motion**: Respect `prefers-reduced-motion: reduce` globally—disable auto-rotating 3D cameras, parallax, and animated GIF autoplay (provide pause/play toggle per WCAG 2.2.2).
- **Responsive Breakpoints**:
  - Mobile (`< 640px`): Bottom-sheet filters, vertical timeline, 2D-default exhibits.
  - Tablet (`640px–1024px`): 2-column archive grid, collapsible era sidebar.
  - Desktop (`>= 1024px`): Multi-column editorial layout, side-by-side Reconstruction Lab comparison, optional 3D Lobby.
