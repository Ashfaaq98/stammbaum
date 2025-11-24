// Tree layout algorithm for family tree visualization

const TreeLayout = {
    // Convert flat person list to hierarchical tree structure
    buildTree(persons) {
        if (!persons || persons.length === 0) return [];

        // Find root persons (those without parents)
        let roots = persons.filter(p => !p.parents || p.parents.length === 0);

        // Filter out people who are only roots because they're spouses
        // (have spouses and their spouses have parents)
        roots = roots.filter(root => {
            // Keep if they have children
            if (root.children && root.children.length > 0) return true;

            // Keep if they have no spouses (truly independent)
            if (!root.spouses || root.spouses.length === 0) return true;

            // Check if any spouse has parents - if so, this person isn't truly a root
            const hasSpouseWithParents = root.spouses.some(spouseId => {
                const spouse = persons.find(p => p.id === spouseId);
                return spouse && spouse.parents && spouse.parents.length > 0;
            });

            return !hasSpouseWithParents; // Exclude if spouse has parents
        });

        // If no roots found, take the oldest person
        if (roots.length === 0 && persons.length > 0) {
            const oldest = persons.reduce((prev, current) => {
                if (!prev.birthDate) return current;
                if (!current.birthDate) return prev;
                return new Date(prev.birthDate) < new Date(current.birthDate) ? prev : current;
            });
            return [this.buildNodeTree(oldest, persons, new Set())];
        }

        // Build tree for each root
        return roots.map(root => this.buildNodeTree(root, persons, new Set()));
    },

    // Build tree structure for a single node and its descendants
    buildNodeTree(person, allPersons, visited) {
        // Prevent circular references
        if (visited.has(person.id)) {
            // Return a new Person instance with empty children
            const personCopy = new Person({
                ...person,
                children: []
            });
            personCopy._children = [];
            return personCopy;
        }

        visited.add(person.id);

        // Create a new Person instance to preserve methods
        const node = new Person(person);
        node._children = [];

        // Add children
        if (person.children && person.children.length > 0) {
            person.children.forEach(childId => {
                const child = allPersons.find(p => p.id === childId);
                if (child && !visited.has(childId)) {
                    node._children.push(this.buildNodeTree(child, allPersons, new Set(visited)));
                }
            });
        }

        return node;
    },

    // Calculate positions for tree nodes (simple hierarchical layout)
    calculatePositions(nodes, width = 800, height = 600) {
        if (!nodes || nodes.length === 0) return [];

        const positioned = [];
        const levelHeight = 150;
        const nodeSpacing = 200;

        // Position each tree
        nodes.forEach((root, treeIndex) => {
            this.positionNode(root, treeIndex * nodeSpacing * 2, 50, nodeSpacing, levelHeight, positioned);
        });

        return positioned;
    },

    // Recursively position nodes
    positionNode(node, x, y, spacing, levelHeight, positioned, level = 0) {
        const position = {
            id: node.id,
            x: x,
            y: y,
            level: level,
            data: node
        };

        positioned.push(position);

        // Position children
        if (node._children && node._children.length > 0) {
            const childSpacing = spacing / Math.max(1, node._children.length - 1);
            const startX = x - (spacing * (node._children.length - 1)) / 2;

            node._children.forEach((child, index) => {
                const childX = startX + (index * spacing);
                const childY = y + levelHeight;
                this.positionNode(child, childX, childY, spacing * 0.8, levelHeight, positioned, level + 1);
            });
        }
    },

    // Get all relationships (edges) between nodes
    getRelationships(persons) {
        const relationships = [];

        persons.forEach(person => {
            // Parent-child relationships
            if (person.children && person.children.length > 0) {
                person.children.forEach(childId => {
                    relationships.push({
                        source: person.id,
                        target: childId,
                        type: 'parent-child'
                    });
                });
            }

            // Spouse relationships
            if (person.spouses && person.spouses.length > 0) {
                person.spouses.forEach(spouseId => {
                    // Only add once (avoid duplicates)
                    if (person.id < spouseId) {
                        relationships.push({
                            source: person.id,
                            target: spouseId,
                            type: 'spouse'
                        });
                    }
                });
            }
        });

        return relationships;
    }
};
