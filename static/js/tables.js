// Table and List Management JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all table features
    initTableSearch();
    initTablePagination();
    initBulkActions();
    initTableExport();
    addTableEnhancements();
});

// Add search box to tables
function initTableSearch() {
    const tables = document.querySelectorAll('.table');
    
    tables.forEach(function(table) {
        const card = table.closest('.card');
        if (!card) return;
        
        const cardBody = card.querySelector('.card-body');
        if (!cardBody) return;
        
        // Check if search already exists
        if (cardBody.querySelector('.table-search')) return;
        
        const searchDiv = document.createElement('div');
        searchDiv.className = 'table-search mb-3';
        searchDiv.innerHTML = `
            <div class="row">
                <div class="col-md-6">
                    <div class="input-group">
                        <span class="input-group-text"><i class="fas fa-search"></i></span>
                        <input type="text" class="form-control search-input" placeholder="Search table...">
                    </div>
                </div>
                <div class="col-md-6 text-end">
                    <button class="btn btn-sm btn-outline-primary export-btn" onclick="exportCurrentTable(this)">
                        <i class="fas fa-download"></i> Export
                    </button>
                    <button class="btn btn-sm btn-outline-secondary print-btn" onclick="window.print()">
                        <i class="fas fa-print"></i> Print
                    </button>
                </div>
            </div>
        `;
        
        cardBody.insertBefore(searchDiv, cardBody.firstChild);
        
        const searchInput = searchDiv.querySelector('.search-input');
        searchInput.addEventListener('input', function() {
            searchTable(this.value, table);
        });
    });
}

// Search table rows
function searchTable(query, table) {
    const tbody = table.querySelector('tbody');
    if (!tbody) return;
    
    const rows = tbody.querySelectorAll('tr');
    const searchTerm = query.toLowerCase();
    let visibleCount = 0;
    
    rows.forEach(function(row) {
        const text = row.textContent.toLowerCase();
        const shouldShow = text.includes(searchTerm);
        row.style.display = shouldShow ? '' : 'none';
        if (shouldShow) visibleCount++;
    });
    
    // Update result count
    updateSearchResults(table, visibleCount, rows.length);
}

// Update search results info
function updateSearchResults(table, visible, total) {
    const card = table.closest('.card');
    if (!card) return;
    
    let resultDiv = card.querySelector('.search-results');
    if (!resultDiv) {
        resultDiv = document.createElement('div');
        resultDiv.className = 'search-results text-muted small mb-2';
        const searchDiv = card.querySelector('.table-search');
        if (searchDiv) {
            searchDiv.appendChild(resultDiv);
        }
    }
    
    if (visible < total) {
        resultDiv.textContent = `Showing ${visible} of ${total} records`;
        resultDiv.style.display = 'block';
    } else {
        resultDiv.style.display = 'none';
    }
}

// Simple client-side pagination
function initTablePagination() {
    const tables = document.querySelectorAll('.table tbody');
    const rowsPerPage = 10;
    
    tables.forEach(function(tbody) {
        const rows = Array.from(tbody.querySelectorAll('tr'));
        
        if (rows.length <= rowsPerPage) return;
        
        const table = tbody.closest('.table');
        const card = table.closest('.card');
        if (!card) return;
        
        const paginationDiv = document.createElement('div');
        paginationDiv.className = 'pagination-controls mt-3';
        paginationDiv.innerHTML = `
            <nav>
                <ul class="pagination justify-content-center">
                    <li class="page-item"><a class="page-link" href="#" data-page="prev">&laquo; Previous</a></li>
                    <li class="page-item"><a class="page-link" href="#" data-page="next">Next &raquo;</a></li>
                </ul>
            </nav>
            <div class="text-center text-muted small">
                <span class="current-page">Page 1</span> of <span class="total-pages">${Math.ceil(rows.length / rowsPerPage)}</span>
            </div>
        `;
        
        const cardBody = card.querySelector('.card-body');
        cardBody.appendChild(paginationDiv);
        
        let currentPage = 1;
        const totalPages = Math.ceil(rows.length / rowsPerPage);
        
        function showPage(page) {
            if (page < 1 || page > totalPages) return;
            
            currentPage = page;
            const start = (page - 1) * rowsPerPage;
            const end = start + rowsPerPage;
            
            rows.forEach(function(row, index) {
                row.style.display = (index >= start && index < end) ? '' : 'none';
            });
            
            paginationDiv.querySelector('.current-page').textContent = `Page ${currentPage}`;
        }
        
        paginationDiv.querySelectorAll('.page-link').forEach(function(link) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const page = this.dataset.page;
                
                if (page === 'prev') {
                    showPage(currentPage - 1);
                } else if (page === 'next') {
                    showPage(currentPage + 1);
                }
            });
        });
        
        showPage(1);
    });
}

// Bulk actions (select multiple rows)
function initBulkActions() {
    const tables = document.querySelectorAll('.table');
    
    tables.forEach(function(table) {
        const tbody = table.querySelector('tbody');
        if (!tbody) return;
        
        // Add checkboxes to each row
        const rows = tbody.querySelectorAll('tr');
        if (rows.length === 0) return;
        
        // Add header checkbox
        const thead = table.querySelector('thead tr');
        if (!thead) return;
        
        const headerCheckbox = document.createElement('th');
        headerCheckbox.innerHTML = '<input type="checkbox" class="select-all">';
        thead.insertBefore(headerCheckbox, thead.firstChild);
        
        // Add row checkboxes
        rows.forEach(function(row) {
            const checkbox = document.createElement('td');
            checkbox.innerHTML = '<input type="checkbox" class="row-select">';
            row.insertBefore(checkbox, row.firstChild);
        });
        
        // Select all functionality
        const selectAll = thead.querySelector('.select-all');
        selectAll.addEventListener('change', function() {
            const rowCheckboxes = tbody.querySelectorAll('.row-select');
            rowCheckboxes.forEach(function(cb) {
                cb.checked = selectAll.checked;
            });
            updateBulkActionBar(table);
        });
        
        // Individual row selection
        tbody.querySelectorAll('.row-select').forEach(function(checkbox) {
            checkbox.addEventListener('change', function() {
                updateBulkActionBar(table);
            });
        });
    });
}

// Update bulk action bar
function updateBulkActionBar(table) {
    const selected = table.querySelectorAll('.row-select:checked').length;
    const card = table.closest('.card');
    if (!card) return;
    
    let actionBar = card.querySelector('.bulk-action-bar');
    
    if (selected > 0) {
        if (!actionBar) {
            actionBar = document.createElement('div');
            actionBar.className = 'bulk-action-bar alert alert-info';
            actionBar.innerHTML = `
                <strong><span class="selected-count">${selected}</span> item(s) selected</strong>
                <button class="btn btn-sm btn-danger ms-3" onclick="bulkDelete()">
                    <i class="fas fa-trash"></i> Delete Selected
                </button>
                <button class="btn btn-sm btn-secondary ms-2" onclick="clearSelection(this)">
                    Clear Selection
                </button>
            `;
            const cardBody = card.querySelector('.card-body');
            cardBody.insertBefore(actionBar, cardBody.firstChild);
        } else {
            actionBar.querySelector('.selected-count').textContent = selected;
        }
    } else if (actionBar) {
        actionBar.remove();
    }
}

// Clear selection
function clearSelection(button) {
    const card = button.closest('.card');
    const checkboxes = card.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(function(cb) {
        cb.checked = false;
    });
    updateBulkActionBar(card.querySelector('.table'));
}

// Bulk delete (placeholder)
function bulkDelete() {
    if (confirm('Are you sure you want to delete the selected items?')) {
        alert('Bulk delete functionality - implement with backend integration');
    }
}

// Export current table
function exportCurrentTable(button) {
    const card = button.closest('.card');
    const table = card.querySelector('.table');
    if (!table) return;
    
    const filename = getTableFilename();
    exportTableToCSV(table, filename);
}

// Get appropriate filename for export
function getTableFilename() {
    const path = window.location.pathname;
    const date = new Date().toISOString().split('T')[0];
    
    if (path.includes('patient')) {
        return `patients-${date}.csv`;
    } else if (path.includes('doctor')) {
        return `doctors-${date}.csv`;
    } else if (path.includes('appointment')) {
        return `appointments-${date}.csv`;
    } else {
        return `export-${date}.csv`;
    }
}

// Enhanced table export
function exportTableToCSV(table, filename) {
    const rows = table.querySelectorAll('tr:not([style*="display: none"])');
    let csv = [];
    
    rows.forEach(function(row) {
        let rowData = [];
        const cells = row.querySelectorAll('td:not(:first-child), th:not(:first-child)');
        
        cells.forEach(function(cell, index) {
            // Skip action columns
            if (cell.textContent.trim().toLowerCase() === 'actions' || 
                cell.querySelector('.btn')) {
                return;
            }
            
            let text = cell.textContent.trim().replace(/"/g, '""');
            rowData.push(`"${text}"`);
        });
        
        if (rowData.length > 0) {
            csv.push(rowData.join(','));
        }
    });
    
    const csvContent = csv.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Show success message
    showToast('Table exported successfully!', 'success');
}

// Add table enhancements (row hover, click effects)
function addTableEnhancements() {
    const tables = document.querySelectorAll('.table tbody tr');
    
    tables.forEach(function(row) {
        // Add hover effect
        row.style.cursor = 'pointer';
        
        // Click to view detail
        row.addEventListener('click', function(e) {
            // Don't trigger if clicking on buttons or checkboxes
            if (e.target.tagName === 'BUTTON' || 
                e.target.tagName === 'A' || 
                e.target.tagName === 'INPUT' ||
                e.target.closest('.btn')) {
                return;
            }
            
            const viewButton = this.querySelector('.btn-info');
            if (viewButton) {
                viewButton.click();
            }
        });
    });
}

// Toast notification
function showToast(message, type = 'info') {
    const toastContainer = getOrCreateToastContainer();
    
    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-white bg-${type} border-0`;
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                ${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    `;
    
    toastContainer.appendChild(toast);
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();
    
    toast.addEventListener('hidden.bs.toast', function() {
        toast.remove();
    });
}

// Get or create toast container
function getOrCreateToastContainer() {
    let container = document.querySelector('.toast-container');
    
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container position-fixed top-0 end-0 p-3';
        container.style.zIndex = '9999';
        document.body.appendChild(container);
    }
    
    return container;
}

// Column visibility toggle
function initColumnVisibility() {
    // Placeholder for column show/hide feature
    console.log('Column visibility controls ready');
}
