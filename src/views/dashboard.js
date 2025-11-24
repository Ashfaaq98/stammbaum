// Dashboard View

const DashboardView = {
    render() {
        const stats = StorageManager.getStatistics();
        const persons = StorageManager.getAllPersons();

        // Get recent persons (last 5 added)
        const recentPersons = persons.slice(-5).reverse();

        return `
      <div class="content-section animate-fadeIn">
        <div style="margin-bottom: var(--spacing-8);">
          <h2 style="font-size: var(--font-size-3xl); margin-bottom: var(--spacing-2);">
            Welcome to Stammbaum
          </h2>
          <p class="text-secondary">
            Manage and visualize your family tree with ease
          </p>
        </div>

        <!-- Statistics Cards -->
        <div class="grid grid-cols-3" style="margin-bottom: var(--spacing-8);">
          <div class="stat-card">
            <div class="stat-value">${stats.totalPersons}</div>
            <div class="stat-label">Total People</div>
          </div>
          
          <div class="stat-card">
            <div class="stat-value">${stats.living}</div>
            <div class="stat-label">Living</div>
          </div>
          
          <div class="stat-card">
            <div class="stat-value">${stats.deceased}</div>
            <div class="stat-label">Deceased</div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="card" style="margin-bottom: var(--spacing-8);">
          <div class="card-header">
            <h3 class="card-title">Quick Actions</h3>
          </div>
          <div class="card-body">
            <div class="grid grid-cols-3">
              <button class="btn btn-primary" onclick="PersonForm.showAddForm()">
                <span>➕</span>
                <span>Add Person</span>
              </button>
              
              <button class="btn btn-secondary" onclick="loadDemoData(); App.navigate('dashboard');">
                <span>📥</span>
                <span>Load Demo Data</span>
              </button>
              
              <button class="btn btn-secondary" onclick="App.navigate('tree')">
                <span>🌳</span>
                <span>View Family Tree</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Recent People -->
        ${persons.length > 0 ? `
          <div class="card">
            <div class="card-header">
              <h3 class="card-title">Recent People</h3>
            </div>
            <div class="card-body">
              <div class="grid grid-cols-2">
                ${recentPersons.map(person => `
                  <div class="person-card" onclick="App.navigate('person', '${person.id}')">
                    <div class="person-card-avatar">
                      ${Helpers.getInitials(person.firstName, person.lastName)}
                    </div>
                    <div class="person-card-name">${person.firstName} ${person.lastName}</div>
                    <div class="person-card-info">
                      ${person.getLifespan()}
                      ${person.isAlive() ? '<span class="badge badge-success">Living</span>' : '<span class="badge badge-error">Deceased</span>'}
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        ` : `
          <div class="empty-state">
            <div class="empty-state-icon">👥</div>
            <h3 class="empty-state-title">No People Yet</h3>
            <p class="empty-state-description">
              Start building your family tree by adding people or loading demo data
            </p>
            <div style="display: flex; gap: var(--spacing-3); justify-content: center;">
              <button class="btn btn-primary" onclick="PersonForm.showAddForm()">
                Add First Person
              </button>
              <button class="btn btn-secondary" onclick="loadDemoData(); App.navigate('dashboard');">
                Load Demo Data
              </button>
            </div>
          </div>
        `}
      </div>
    `;
    }
};
