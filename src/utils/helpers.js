// Helper utility functions

const Helpers = {
    // Format date for display
    formatDate(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    },

    // Format date for input field
    formatDateForInput(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toISOString().split('T')[0];
    },

    // Get initials from name
    getInitials(firstName, lastName) {
        const first = firstName ? firstName.charAt(0).toUpperCase() : '';
        const last = lastName ? lastName.charAt(0).toUpperCase() : '';
        return first + last;
    },

    // Calculate age from birth date
    calculateAge(birthDate, deathDate = null) {
        if (!birthDate) return null;

        const birth = new Date(birthDate);
        const end = deathDate ? new Date(deathDate) : new Date();

        let age = end.getFullYear() - birth.getFullYear();
        const monthDiff = end.getMonth() - birth.getMonth();

        if (monthDiff < 0 || (monthDiff === 0 && end.getDate() < birth.getDate())) {
            age--;
        }

        return age;
    },

    // Escape HTML
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },

    // Debounce function
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Generate color from string (for avatars)
    stringToColor(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            hash = str.charCodeAt(i) + ((hash << 5) - hash);
        }

        const hue = hash % 360;
        return `hsl(${hue}, 70%, 60%)`;
    },

    // Check if two arrays have common elements
    hasCommonElements(arr1, arr2) {
        return arr1.some(item => arr2.includes(item));
    },

    // Remove duplicates from array
    uniqueArray(arr) {
        return [...new Set(arr)];
    },

    // Sort persons by name
    sortPersonsByName(persons) {
        return [...persons].sort((a, b) => {
            const nameA = `${a.lastName} ${a.firstName}`.toLowerCase();
            const nameB = `${b.lastName} ${b.firstName}`.toLowerCase();
            return nameA.localeCompare(nameB);
        });
    },

    // Filter persons by search term
    filterPersons(persons, searchTerm) {
        if (!searchTerm) return persons;

        const term = searchTerm.toLowerCase();
        return persons.filter(person => {
            const fullName = `${person.firstName} ${person.lastName}`.toLowerCase();
            const birthPlace = (person.birthPlace || '').toLowerCase();
            return fullName.includes(term) || birthPlace.includes(term);
        });
    },

    // Show notification/toast
    showNotification(message, type = 'info') {
        // Simple console log for now, can be enhanced with a toast library
        console.log(`[${type.toUpperCase()}] ${message}`);

        // You can add visual notification here
        alert(message);
    },

    // Confirm action
    confirmAction(message) {
        return confirm(message);
    }
};
