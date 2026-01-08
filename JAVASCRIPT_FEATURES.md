# JavaScript Features Documentation

## Overview
The Hospital Management System includes comprehensive JavaScript functionality to enhance user experience with real-time validation, interactive tables, and dynamic UI updates.

## JavaScript Files

### 1. **main.js** - Core Functionality
- **Auto-dismiss alerts**: Alerts automatically close after 5 seconds
- **Delete confirmations**: Confirms before deleting any records
- **Active navigation**: Highlights current page in navbar
- **Form validation**: Basic client-side validation for all forms
- **Phone formatting**: Automatically formats phone numbers
- **Email validation**: Real-time email validation
- **Tooltips initialization**: Bootstrap tooltip support
- **Loading spinners**: Visual feedback for async operations
- **Dashboard animations**: Animated statistics counters

### 2. **forms.js** - Form-Specific Features
- **Patient Form Validation**:
  - Email format validation
  - Phone number formatting (10 digits minimum)
  - Date of birth validation (prevents future dates, validates age)
  - Required field checks

- **Doctor Form Validation**:
  - Email and phone validation
  - Experience years validation (0-70 years)
  - Consultation fee validation (non-negative)
  - Qualification and specialization checks

- **Appointment Form Validation**:
  - Date validation (only current/future dates allowed)
  - Time validation (8 AM - 6 PM working hours)
  - Patient and doctor selection validation
  - Day of week display
  - Doctor availability hints

- **Additional Features**:
  - Real-time character counter for textareas
  - Field-level error messages
  - Info messages for helpful hints

### 3. **dashboard.js** - Dashboard Features
- **Animated Statistics**: Numbers count up when page loads
- **Real-time Clock**: Live clock in navigation bar
- **Table Sorting**: Click column headers to sort
- **Status Badge Effects**: Hover animations on status badges
- **Search Functionality**: Search recent appointments
- **Data Export**: Export dashboard statistics to JSON
- **Refresh Data**: Placeholder for AJAX data refresh

### 4. **tables.js** - Table Management
- **Smart Search**:
  - Search box automatically added to all tables
  - Real-time filtering with result count
  - Case-insensitive search

- **Pagination**:
  - Client-side pagination (10 rows per page)
  - Previous/Next navigation
  - Page indicators

- **Bulk Actions**:
  - Select multiple rows with checkboxes
  - Select all functionality
  - Bulk action bar shows selection count
  - Delete multiple items (placeholder)

- **Export Features**:
  - Export tables to CSV format
  - Automatic filename generation with date
  - Excludes action columns and hidden rows

- **Enhanced Interactions**:
  - Row hover effects
  - Click row to view details
  - Toast notifications for actions

- **Print Support**:
  - Print-friendly table format
  - Hides unnecessary UI elements when printing

## Features by Page

### Login Page
- Enter key submits form
- Focus on username field on load
- Password visibility toggle (can be added)

### Dashboard
- ✅ Animated statistics cards
- ✅ Live clock display
- ✅ Sortable appointment table
- ✅ Search appointments
- ✅ Status badge hover effects
- ✅ Export functionality

### Patient List/Doctor List/Appointment List
- ✅ Smart search with result count
- ✅ Client-side pagination
- ✅ Bulk selection with checkboxes
- ✅ Export to CSV
- ✅ Print functionality
- ✅ Click row to view details
- ✅ Row hover effects

### Forms (Add/Edit)
- ✅ Real-time field validation
- ✅ Email format validation
- ✅ Phone number formatting
- ✅ Date validation
- ✅ Character counters for textareas
- ✅ Field-specific error messages
- ✅ Required field indicators
- ✅ Form submission validation

### Detail Pages
- ✅ Delete confirmation dialogs
- ✅ Related records display
- ✅ Status badge interactions

## Usage Examples

### Add Custom Validation
```javascript
// In forms.js
const myInput = document.getElementById('my-input');
myInput.addEventListener('blur', function() {
    if (!myCustomValidation(this.value)) {
        showFieldError(this, 'Custom error message');
    }
});
```

### Export Table
```javascript
// Click the export button on any list page
// Or call programmatically:
exportTableToCSV(tableElement, 'my-export.csv');
```

### Show Toast Notification
```javascript
showToast('Operation successful!', 'success');
showToast('Error occurred', 'danger');
showToast('Information', 'info');
```

### Search Table
```javascript
// Automatically added to all tables
// Or call programmatically:
searchTable('search term', tableElement);
```

## Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Dependencies
- Bootstrap 5.3.0 (included via CDN)
- Font Awesome 6.4.0 (included via CDN)
- No additional JavaScript libraries required

## Performance Notes
- All JavaScript is vanilla JS (no jQuery required)
- Minimal DOM manipulation for better performance
- Event delegation used where appropriate
- Animations use CSS transitions for smooth performance

## Future Enhancements
- [ ] AJAX form submissions
- [ ] Real-time notifications with WebSocket
- [ ] Advanced chart visualizations
- [ ] Doctor availability calendar
- [ ] Appointment reminder system
- [ ] Patient search with autocomplete
- [ ] Advanced filtering options
- [ ] Data visualization dashboard

## Customization
All JavaScript files are well-commented and modular. You can:
- Add new validation rules in `forms.js`
- Customize table behavior in `tables.js`
- Add dashboard widgets in `dashboard.js`
- Extend core functionality in `main.js`

## Testing
Open browser console and check for:
```javascript
console.log('All JavaScript loaded successfully');
```

Test individual features:
- Fill forms and check validation
- Click table headers to sort
- Use search boxes to filter
- Export tables to CSV
- Check animations on dashboard

## Troubleshooting

**JavaScript not loading?**
- Check browser console for errors
- Verify static files are being served
- Run `python manage.py collectstatic` if needed

**Validation not working?**
- Check form field names match expected patterns
- Verify Bootstrap 5 is loaded
- Check browser console for errors

**Export/Print not working?**
- Check browser permissions
- Verify table structure is correct
- Check for JavaScript errors in console
