import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'hospital_project.settings')
django.setup()

from hospital.models import Patient, Doctor, Appointment

print("\n" + "="*60)
print("DATABASE STATUS CHECK")
print("="*60)

# Count all records
total_patients = Patient.objects.count()
total_doctors = Doctor.objects.count()
total_appointments = Appointment.objects.count()

print(f"\n📊 Current Statistics:")
print(f"   Total Patients: {total_patients}")
print(f"   Total Doctors: {total_doctors}")
print(f"   Total Appointments: {total_appointments}")

# List all patients
if total_patients > 0:
    print(f"\n👥 Patient List:")
    for patient in Patient.objects.all():
        print(f"   - {patient.first_name} {patient.last_name} ({patient.email})")
else:
    print("\n⚠️  No patients found in database!")

# List all doctors
if total_doctors > 0:
    print(f"\n👨‍⚕️ Doctor List:")
    for doctor in Doctor.objects.all():
        print(f"   - Dr. {doctor.first_name} {doctor.last_name} ({doctor.specialization})")
else:
    print("\n⚠️  No doctors found in database!")

print("\n" + "="*60)
print("✅ Database check complete!")
print("="*60 + "\n")
