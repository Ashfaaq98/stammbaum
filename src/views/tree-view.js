// Tree View - Family Tree Visualization

const TreeView = {
  currentZoom: 1.0,
  minZoom: 0.1, // Lowered to 10%
  maxZoom: 2.0,
  isDragging: false,
  startX: 0,
  startY: 0,
  scrollLeft: 0,
  scrollTop: 0,

  render() {
    const persons = StorageManager.getAllPersons();

    if (persons.length === 0) {
      return `
        <div class="content-section">
          <div class="empty-state">
            <div class="empty-state-icon">🌳</div>
            <h3 class="empty-state-title">No Family Tree Yet</h3>
            <p class="empty-state-description">
              Add people to your family tree to visualize it here
            </p>
            <button class="btn btn-primary" onclick="PersonForm.showAddForm()">
              Add First Person
            </button>
          </div>
        </div>
      `;
    }

    return `
      <div class="content-section" style="max-width: none; height: calc(100vh - 100px); display: flex; flex-direction: column;">
        <div style="margin-bottom: var(--spacing-4); display: flex; justify-content: space-between; align-items: center; flex-shrink: 0;">
          <div>
            <h2 style="font-size: var(--font-size-2xl); margin-bottom: var(--spacing-2);">
              Family Tree
            </h2>
            <p class="text-secondary">
              Top-to-bottom visualization of your family tree
            </p>
          </div>
          
          <!-- Zoom Controls -->
          <div style="display: flex; gap: var(--spacing-2); align-items: center;">
            <button class="btn btn-secondary btn-sm" onclick="TreeView.zoomOut()" title="Zoom Out">
              <span style="font-size: 1.2rem;">−</span>
            </button>
            <span id="zoom-level" style="min-width: 60px; text-align: center; font-size: var(--font-size-sm);">100%</span>
            <button class="btn btn-secondary btn-sm" onclick="TreeView.zoomIn()" title="Zoom In">
              <span style="font-size: 1.2rem;">+</span>
            </button>
            <button class="btn btn-secondary btn-sm" onclick="TreeView.resetZoom()" title="Reset Zoom">
              <span style="font-size: var(--font-size-sm);">Reset</span>
            </button>
          </div>
        </div>

        <div class="card" style="flex: 1; overflow: hidden; background: var(--color-bg-primary); position: relative; cursor: grab;" id="tree-scroll-container">
          <div id="tree-container" style="position: absolute; min-width: 100%; min-height: 100%; transform-origin: top left; transition: transform 0.1s ease-out;">
            ${this.renderTopDownTree(persons)}
          </div>
        </div>
      </div>
    `;
  },

  // Zoom in
  zoomIn() {
    this.currentZoom = Math.min(this.maxZoom, this.currentZoom + 0.1);
    this.applyZoom();
  },

  // Zoom out
  zoomOut() {
    this.currentZoom = Math.max(this.minZoom, this.currentZoom - 0.1);
    this.applyZoom();
  },

  // Reset zoom
  resetZoom() {
    this.currentZoom = 1.0;
    this.applyZoom();
  },

  // Apply zoom transformation
  applyZoom() {
    const container = document.getElementById('tree-container');
    const zoomLevel = document.getElementById('zoom-level');

    if (container) {
      container.style.transform = `scale(${this.currentZoom})`;
    }

    if (zoomLevel) {
      zoomLevel.textContent = Math.round(this.currentZoom * 100) + '%';
    }
  },

  // Render top-to-down tree visualization
  renderTopDownTree(persons) {
    const trees = TreeLayout.buildTree(persons);

    if (trees.length === 0) {
      return '<div style="padding: var(--spacing-8); text-align: center; color: var(--color-text-secondary);">No tree structure to display</div>';
    }

    // Calculate layout for each tree
    let html = '<svg id="tree-connections" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1;"></svg>';
    html += '<div style="position: relative; z-index: 2;">';

    let currentXOffset = 0;
    const nodeWidth = 280;
    const horizontalSpacing = 60; // Minimum gap between nodes
    const treePadding = 200; // Padding between separate trees

    // Store connections to draw later
    if (!window.treeConnections) window.treeConnections = [];
    window.treeConnections = [];

    trees.forEach((root, treeIndex) => {
      // Calculate width of this tree
      const treeWidth = this.calculateSubtreeWidth(root, nodeWidth, horizontalSpacing);

      // Render tree at current offset
      html += this.renderTreeNode(root, 0, currentXOffset, 0);

      // Update offset for next tree
      currentXOffset += treeWidth + treePadding;
    });

    html += '</div>';

    return html;
  },

  // Render a single node and calculate its position
  renderTreeNode(node, level, xOffset, indexInLevel) {
    const nodeWidth = 280;
    const nodeHeight = 120;
    const levelHeight = 250;
    const horizontalSpacing = 60; // Gap between adjacent nodes

    // First pass: calculate the width needed for this subtree
    const subtreeWidth = this.calculateSubtreeWidth(node, nodeWidth, horizontalSpacing);

    // Position this node centered in its subtree width
    const x = xOffset + (subtreeWidth - nodeWidth) / 2;
    const y = level * levelHeight + 40;

    let html = `
      <div class="tree-node" id="node-${node.id}" data-id="${node.id}" style="
        position: absolute;
        left: ${x}px;
        top: ${y}px;
        width: ${nodeWidth}px;
      ">
        <div class="card" style="
          cursor: pointer;
          background: var(--color-bg-secondary);
          border: 2px solid var(--color-border);
          transition: all var(--transition-base);
          height: 100%;
        " onclick="App.navigate('person', '${node.id}')"
        onmouseover="this.style.borderColor='var(--color-accent-primary)'; this.style.boxShadow='var(--shadow-glow)';"
        onmouseout="this.style.borderColor='var(--color-border)'; this.style.boxShadow='var(--shadow-md)';">
          <div style="display: flex; align-items: center; gap: var(--spacing-3); padding: var(--spacing-4);">
            <div style="
              width: 50px;
              height: 50px;
              border-radius: var(--radius-full);
              background: var(--gradient-primary);
              display: flex;
              align-items: center;
              justify-content: center;
              font-weight: bold;
              color: white;
              font-size: var(--font-size-lg);
              flex-shrink: 0;
            ">
              ${Helpers.getInitials(node.firstName, node.lastName)}
            </div>
            <div style="flex: 1; min-width: 0;">
              <div style="
                font-weight: var(--font-weight-semibold);
                font-size: var(--font-size-base);
                margin-bottom: var(--spacing-1);
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
              ">
                ${node.firstName} ${node.lastName}
              </div>
              <div style="
                font-size: var(--font-size-xs);
                color: var(--color-text-secondary);
                margin-bottom: var(--spacing-1);
              ">
                ${node.getLifespan() || 'No dates'}
              </div>
              ${node.isAlive()
        ? '<span class="badge badge-success" style="font-size: 0.65rem;">Living</span>'
        : '<span class="badge badge-error" style="font-size: 0.65rem;">Deceased</span>'}
            </div>
          </div>
          ${node.spouses && node.spouses.length > 0 ? `
            <div style="
              padding: 0 var(--spacing-4) var(--spacing-2) var(--spacing-4);
              font-size: var(--font-size-xs);
              color: var(--color-text-tertiary);
              border-top: 1px solid var(--color-border);
              padding-top: var(--spacing-2);
              margin-top: var(--spacing-2);
            ">
              💑 ${node.spouses.length} spouse${node.spouses.length > 1 ? 's' : ''}
            </div>
          ` : ''}
        </div>
      </div>
    `;

    // Render children
    if (node._children && node._children.length > 0) {
      const childLevel = level + 1;
      let childXOffset = xOffset;

      node._children.forEach((child, index) => {
        html += this.renderTreeNode(child, childLevel, childXOffset, index);

        // Store connection to draw later
        window.treeConnections.push({ parentId: node.id, childId: child.id });

        // Move x offset for next sibling by the width of this child's subtree
        const childSubtreeWidth = this.calculateSubtreeWidth(child, nodeWidth, horizontalSpacing);
        childXOffset += childSubtreeWidth;
      });
    }

    return html;
  },

  // Calculate the total width needed for a subtree
  calculateSubtreeWidth(node, nodeWidth, spacing) {
    // If no children, just need space for this node plus spacing
    if (!node._children || node._children.length === 0) {
      return nodeWidth + spacing;
    }

    // Calculate total width needed for all children
    let totalChildrenWidth = 0;
    node._children.forEach(child => {
      totalChildrenWidth += this.calculateSubtreeWidth(child, nodeWidth, spacing);
    });

    // Return the maximum of: node width or total children width
    return Math.max(nodeWidth + spacing, totalChildrenWidth);
  },

  // Draw SVG connection line between parent and child using DOM positions
  drawConnection(parentId, childId) {
    const svg = document.getElementById('tree-connections');
    const container = document.getElementById('tree-container');
    const parentNode = document.getElementById(`node-${parentId}`);
    const childNode = document.getElementById(`node-${childId}`);

    if (!svg || !container || !parentNode || !childNode) return;

    // Get positions relative to the container
    // We can use offsetLeft/offsetTop since they are absolutely positioned in the container
    const parentX = parentNode.offsetLeft + parentNode.offsetWidth / 2;
    const parentY = parentNode.offsetTop + parentNode.offsetHeight;

    const childX = childNode.offsetLeft + childNode.offsetWidth / 2;
    const childY = childNode.offsetTop;

    // Create path: down from parent, horizontal, down to child
    const midY = (parentY + childY) / 2;

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const d = `M ${parentX} ${parentY} 
               L ${parentX} ${midY}
               L ${childX} ${midY}
               L ${childX} ${childY}`;

    path.setAttribute('d', d);
    path.setAttribute('stroke', 'var(--color-accent-primary)');
    path.setAttribute('stroke-width', '2');
    path.setAttribute('fill', 'none');
    path.setAttribute('opacity', '0.5');

    svg.appendChild(path);
  },

  afterRender() {
    // Adjust SVG height to match content and draw connections
    setTimeout(() => {
      const container = document.getElementById('tree-container');
      const svg = document.getElementById('tree-connections');
      const scrollContainer = document.getElementById('tree-scroll-container');

      if (container && svg) {
        const nodes = container.querySelectorAll('.tree-node');
        let maxY = 0;
        let maxX = 0;

        nodes.forEach(node => {
          // Use offset properties for simpler calculation relative to container
          const relativeY = node.offsetTop + node.offsetHeight;
          const relativeX = node.offsetLeft + node.offsetWidth;
          maxY = Math.max(maxY, relativeY);
          maxX = Math.max(maxX, relativeX);
        });

        container.style.minHeight = (maxY + 40) + 'px';
        container.style.minWidth = (maxX + 40) + 'px';
        svg.style.height = (maxY + 40) + 'px';
        svg.style.width = (maxX + 40) + 'px';
      }

      // Draw all connections now that DOM is ready
      if (window.treeConnections) {
        window.treeConnections.forEach(conn => {
          this.drawConnection(conn.parentId, conn.childId);
        });
      }

      // Initialize zoom level display
      this.applyZoom();

      // Setup drag-to-pan functionality
      if (scrollContainer) {
        // Mouse wheel zoom
        scrollContainer.addEventListener('wheel', (e) => {
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            if (e.deltaY < 0) {
              this.zoomIn();
            } else {
              this.zoomOut();
            }
          }
        }, { passive: false });

        // Drag to pan
        scrollContainer.addEventListener('mousedown', (e) => {
          this.isDragging = true;
          this.startX = e.pageX - scrollContainer.offsetLeft;
          this.startY = e.pageY - scrollContainer.offsetTop;
          this.scrollLeft = scrollContainer.scrollLeft;
          this.scrollTop = scrollContainer.scrollTop;
          scrollContainer.style.cursor = 'grabbing';
        });

        scrollContainer.addEventListener('mouseleave', () => {
          this.isDragging = false;
          scrollContainer.style.cursor = 'grab';
        });

        scrollContainer.addEventListener('mouseup', () => {
          this.isDragging = false;
          scrollContainer.style.cursor = 'grab';
        });

        scrollContainer.addEventListener('mousemove', (e) => {
          if (!this.isDragging) return;
          e.preventDefault();
          const x = e.pageX - scrollContainer.offsetLeft;
          const y = e.pageY - scrollContainer.offsetTop;
          const walkX = (x - this.startX) * 1.5; // Scroll speed multiplier
          const walkY = (y - this.startY) * 1.5;
          scrollContainer.scrollLeft = this.scrollLeft - walkX;
          scrollContainer.scrollTop = this.scrollTop - walkY;
        });
      }
    }, 200);
  }
};
