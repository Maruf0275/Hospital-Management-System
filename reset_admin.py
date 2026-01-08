import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'hospital_project.settings')
django.setup()

from django.contrib.auth.models import User

# Delete existing admin user if exists and create new one
try:
    User.objects.filter(username='admin').delete()
    print("Deleted existing admin user")
except:
    pass

# Create new superuser
user = User.objects.create_superuser('admin', 'admin@hospital.com', 'admin')
print("\n" + "="*50)
print("✅ Superuser created successfully!")
print("="*50)
print("Username: admin")
print("Password: admin")
print("="*50)
print("\nYou can now login at: http://127.0.0.1:8000/")
print("="*50)
