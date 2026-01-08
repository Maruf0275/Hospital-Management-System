# Hospital Management System

A simple Django-based Hospital Management System for managing patients, doctors, and appointments.

## Features

- **Patient Management**: Add, view, update, and delete patient records
- **Doctor Management**: Manage doctor profiles with specialization and availability
- **Appointment Scheduling**: Schedule and manage appointments between patients and doctors
- **Dashboard**: View system statistics and recent appointments
- **User Authentication**: Secure login system for staff
- **Interactive UI**: JavaScript-powered features including:
  - Real-time form validation
  - Smart table search and filtering
  - Client-side pagination
  - Bulk actions (select multiple items)
  - Export to CSV functionality
  - Animated statistics
  - Toast notifications
  - Auto-save forms (coming soon)

## Installation

1. Create a virtual environment:
   ```bash
   python -m venv venv
   ```

2. Activate the virtual environment:
   - Windows: `venv\Scripts\activate`
   - Mac/Linux: `source venv/bin/activate`

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Run migrations:
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

5. Create a superuser:
   ```bash
   python manage.py createsuperuser
   ```

6. Run the development server:
   ```bash
   python manage.py runserver
   ```

7. Access the application at `http://127.0.0.1:8000/`

## Default Login

After creating a superuser, use those credentials to log in.

## Admin Panel

Access the Django admin panel at `http://127.0.0.1:8000/admin/`

## Project Structure

```
Hospital-Management-System/
├── hospital/                 # Main application
│   ├── models.py            # Database models
│   ├── views.py             # View functions
│   ├── forms.py             # Form definitions
│   ├── urls.py              # URL routing
│   └── admin.py             # Admin configuration
├── hospital_project/         # Project settings
│   ├── settings.py          # Django settings
│   ├── urls.py              # Main URL configuration
│   └── wsgi.py              # WSGI configuration
├── templates/               # HTML templates
│   └── hospital/
├── static/                  # Static files (CSS, JS)
│   └── css/
├── manage.py                # Django management script
└── requirements.txt         # Python dependencies
```

## Technologies Used

- Django 4.2+ (Backend Framework)
- SQLite (Database)
- Bootstrap 5 (Frontend Framework)
- Font Awesome (Icons)
- Vanilla JavaScript (No jQuery - Modern ES6+)
  - Form validation and enhancement
  - Table interactions (search, sort, pagination)
  - Dashboard animations
  - Export and print functionality

## JavaScript Features

The project includes comprehensive JavaScript functionality:
- **main.js**: Core features (alerts, validation, animations)
- **forms.js**: Form-specific validation and enhancement
- **dashboard.js**: Dashboard interactions and statistics
- **tables.js**: Table management (search, pagination, export)

For detailed JavaScript documentation, see [JAVASCRIPT_FEATURES.md](JAVASCRIPT_FEATURES.md)

## License

This project is for educational purposes.
