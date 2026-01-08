// Dashboard-specific JavaScript

document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('dashboard')) {
        initDashboard();
    }
});

function initDashboard() {
    // Animate statistics cards
    animateStatistics();
    
    // Add real-time clock
    addClock();
    
    // Add table sorting
    initTableSorting();
    
    // Add status badge hover effects
    addStatusBadgeEffects();
}

// Animate statistics on dashboard
function animateStatistics() {
    const statCards = document.querySelectorAll('.card-body h2');
    
    statCards.forEach(function(card, index) {
        const finalValue = parseInt(card.textContent.trim());
        console.log('Found stat card with value:', finalValue);  // Debug log
        
        if (!isNaN(finalValue) && finalValue >= 0) {
            card.setAttribute('data-target', finalValue);
            card.textContent = '0';
            
            setTimeout(function() {
                const target = parseInt(card.getAttribute('data-target'));
                console.log('Animating to:', target);  // Debug log
                animateValue(card, 0, target, 1500);
            }, index * 200);
        }
    });
}

// Add real-time clock to dashboard
function addClock() {
    const navbar = document.querySelector('.navbar-nav');
    if (!navbar) return;
    
    const clockItem = document.createElement('li');
    clockItem.className = 'nav-item';
    clockItem.innerHTML = '<span class="nav-link" id="live-clock"><i class="fas fa-clock"></i> <span id="time"></span></span>';
    navbar.appendChild(clockItem);
    
    updateClock();
    setInterval(updateClock, 1000);
}

function updateClock() {
    const timeElement = document.getElementById('time');
    if (!timeElement) return;
    
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        second: '2-digit'
    });
    timeElement.textContent = timeString;
}

// Table sorting functionality
function initTableSorting() {
    const tables = document.querySelectorAll('.table');
    
    tables.forEach(function(table) {
        const headers = table.querySelectorAll('thead th');
        
        headers.forEach(function(header, index) {
            if (header.textContent.includes('Actions')) return;
            
            header.style.cursor = 'pointer';
            header.title = 'Click to sort';
            
            header.addEventListener('click', function() {
                sortTable(table, index);
            });
        });
    });
}

function sortTable(table, columnIndex) {
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    
    const sortedRows = rows.sort(function(a, b) {
        const aValue = a.querySelectorAll('td')[columnIndex].textContent.trim();
        const bValue = b.querySelectorAll('td')[columnIndex].textContent.trim();
        
        // Try to compare as numbers first
        const aNum = parseFloat(aValue);
        const bNum = parseFloat(bValue);
        
        if (!isNaN(aNum) && !isNaN(bNum)) {
            return aNum - bNum;
        }
        
        // Compare as strings
        return aValue.localeCompare(bValue);
    });
    
    // Re-append sorted rows
    sortedRows.forEach(function(row) {
        tbody.appendChild(row);
    });
}

// Status badge hover effects
function addStatusBadgeEffects() {
    const badges = document.querySelectorAll('.badge');
    
    badges.forEach(function(badge) {
        badge.style.cursor = 'pointer';
        badge.title = `Status: ${badge.textContent}`;
        
        badge.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.transition = 'transform 0.2s';
        });
        
        badge.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// Chart functionality (if you want to add charts later)
function initCharts() {
    // Placeholder for chart initialization
    // You can use Chart.js or similar library
    console.log('Charts ready to be implemented');
}

// Refresh dashboard data without page reload
function refreshDashboardData() {
    // Placeholder for AJAX refresh
    // In a real application, fetch updated data from server
    console.log('Refreshing dashboard data...');
    
    // Show loading indicator
    const refreshBtn = document.getElementById('refresh-btn');
    if (refreshBtn) {
        const hideSpinner = showLoadingSpinner(refreshBtn);
        
        setTimeout(function() {
            hideSpinner();
            // Update data here
        }, 1000);
    }
}

// Add search functionality to recent appointments
document.addEventListener('DOMContentLoaded', function() {
    const appointmentsTable = document.querySelector('.table');
    if (appointmentsTable && window.location.pathname.includes('dashboard')) {
        const searchContainer = document.createElement('div');
        searchContainer.className = 'mb-3';
        searchContainer.innerHTML = `
            <input type="text" class="form-control" id="appointment-search" placeholder="Search appointments...">
        `;
        
        const cardBody = appointmentsTable.closest('.card-body');
        if (cardBody) {
            cardBody.insertBefore(searchContainer, appointmentsTable.parentElement);
            
            document.getElementById('appointment-search').addEventListener('input', function(e) {
                const searchTerm = e.target.value.toLowerCase();
                const rows = appointmentsTable.querySelectorAll('tbody tr');
                
                rows.forEach(function(row) {
                    const text = row.textContent.toLowerCase();
                    row.style.display = text.includes(searchTerm) ? '' : 'none';
                });
            });
        }
    }
});

// Notification system (placeholder)
function showNotification(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3`;
    alertDiv.style.zIndex = '9999';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertDiv);
    
    setTimeout(function() {
        alertDiv.remove();
    }, 5000);
}

// Export dashboard data
function exportDashboard() {
    const dashboardData = {
        timestamp: new Date().toISOString(),
        statistics: {
            total_patients: document.querySelector('.bg-primary h2')?.textContent || '0',
            total_doctors: document.querySelector('.bg-success h2')?.textContent || '0',
            total_appointments: document.querySelector('.bg-info h2')?.textContent || '0',
            scheduled: document.querySelector('.bg-warning h2')?.textContent || '0'
        }
    };
    
    const dataStr = JSON.stringify(dashboardData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `dashboard-export-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
}
