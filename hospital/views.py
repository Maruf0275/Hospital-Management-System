from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from django.contrib.auth import login, logout, authenticate
from django.contrib.auth.forms import AuthenticationForm
from django.contrib import messages
from django.db.models import Count, Q
from .models import Patient, Doctor, Appointment
from .forms import PatientForm, DoctorForm, AppointmentForm


def login_view(request):
    """Handle user login"""
    if request.user.is_authenticated:
        return redirect('dashboard')
    
    if request.method == 'POST':
        form = AuthenticationForm(request, data=request.POST)
        if form.is_valid():
            username = form.cleaned_data.get('username')
            password = form.cleaned_data.get('password')
            user = authenticate(username=username, password=password)
            if user is not None:
                login(request, user)
                messages.success(request, f"Welcome back, {username}!")
                return redirect('dashboard')
        messages.error(request, "Invalid username or password.")
    else:
        form = AuthenticationForm()
    return render(request, 'hospital/login.html', {'form': form})


def logout_view(request):
    """Handle user logout"""
    logout(request)
    messages.info(request, "You have been logged out successfully.")
    return redirect('login')


@login_required
def dashboard(request):
    """Display the main dashboard with statistics"""
    total_patients = Patient.objects.count()
    total_doctors = Doctor.objects.count()
    total_appointments = Appointment.objects.count()
    scheduled_appointments = Appointment.objects.filter(status='Scheduled').count()
    
    # Debug: Print to console
    print(f"Dashboard Stats - Patients: {total_patients}, Doctors: {total_doctors}, Appointments: {total_appointments}")
    
    recent_appointments = Appointment.objects.select_related('patient', 'doctor').all()[:5]
    
    context = {
        'total_patients': total_patients,
        'total_doctors': total_doctors,
        'total_appointments': total_appointments,
        'scheduled_appointments': scheduled_appointments,
        'recent_appointments': recent_appointments,
    }
    return render(request, 'hospital/dashboard.html', context)


# Patient Views
@login_required
def patient_list(request):
    """Display list of all patients"""
    patients = Patient.objects.all()
    return render(request, 'hospital/patient_list.html', {'patients': patients})


@login_required
def patient_detail(request, pk):
    """Display details of a specific patient"""
    patient = get_object_or_404(Patient, pk=pk)
    appointments = patient.appointments.all()
    return render(request, 'hospital/patient_detail.html', {
        'patient': patient,
        'appointments': appointments
    })


@login_required
def patient_create(request):
    """Create a new patient"""
    if request.method == 'POST':
        form = PatientForm(request.POST)
        if form.is_valid():
            patient = form.save()
            messages.success(request, f"Patient {patient} created successfully!")
            return redirect('patient_detail', pk=patient.pk)
    else:
        form = PatientForm()
    return render(request, 'hospital/patient_form.html', {'form': form, 'title': 'Add New Patient'})


@login_required
def patient_update(request, pk):
    """Update an existing patient"""
    patient = get_object_or_404(Patient, pk=pk)
    if request.method == 'POST':
        form = PatientForm(request.POST, instance=patient)
        if form.is_valid():
            patient = form.save()
            messages.success(request, f"Patient {patient} updated successfully!")
            return redirect('patient_detail', pk=patient.pk)
    else:
        form = PatientForm(instance=patient)
    return render(request, 'hospital/patient_form.html', {
        'form': form,
        'title': 'Edit Patient',
        'patient': patient
    })


@login_required
def patient_delete(request, pk):
    """Delete a patient"""
    patient = get_object_or_404(Patient, pk=pk)
    if request.method == 'POST':
        patient_name = str(patient)
        patient.delete()
        messages.success(request, f"Patient {patient_name} deleted successfully!")
        return redirect('patient_list')
    return render(request, 'hospital/patient_confirm_delete.html', {'patient': patient})


# Doctor Views
@login_required
def doctor_list(request):
    """Display list of all doctors"""
    doctors = Doctor.objects.all()
    return render(request, 'hospital/doctor_list.html', {'doctors': doctors})


@login_required
def doctor_detail(request, pk):
    """Display details of a specific doctor"""
    doctor = get_object_or_404(Doctor, pk=pk)
    appointments = doctor.appointments.all()
    return render(request, 'hospital/doctor_detail.html', {
        'doctor': doctor,
        'appointments': appointments
    })


@login_required
def doctor_create(request):
    """Create a new doctor"""
    if request.method == 'POST':
        form = DoctorForm(request.POST)
        if form.is_valid():
            doctor = form.save()
            messages.success(request, f"Doctor {doctor} created successfully!")
            return redirect('doctor_detail', pk=doctor.pk)
    else:
        form = DoctorForm()
    return render(request, 'hospital/doctor_form.html', {'form': form, 'title': 'Add New Doctor'})


@login_required
def doctor_update(request, pk):
    """Update an existing doctor"""
    doctor = get_object_or_404(Doctor, pk=pk)
    if request.method == 'POST':
        form = DoctorForm(request.POST, instance=doctor)
        if form.is_valid():
            doctor = form.save()
            messages.success(request, f"Doctor {doctor} updated successfully!")
            return redirect('doctor_detail', pk=doctor.pk)
    else:
        form = DoctorForm(instance=doctor)
    return render(request, 'hospital/doctor_form.html', {
        'form': form,
        'title': 'Edit Doctor',
        'doctor': doctor
    })


@login_required
def doctor_delete(request, pk):
    """Delete a doctor"""
    doctor = get_object_or_404(Doctor, pk=pk)
    if request.method == 'POST':
        doctor_name = str(doctor)
        doctor.delete()
        messages.success(request, f"Doctor {doctor_name} deleted successfully!")
        return redirect('doctor_list')
    return render(request, 'hospital/doctor_confirm_delete.html', {'doctor': doctor})


# Appointment Views
@login_required
def appointment_list(request):
    """Display list of all appointments"""
    appointments = Appointment.objects.select_related('patient', 'doctor').all()
    return render(request, 'hospital/appointment_list.html', {'appointments': appointments})


@login_required
def appointment_detail(request, pk):
    """Display details of a specific appointment"""
    appointment = get_object_or_404(Appointment, pk=pk)
    return render(request, 'hospital/appointment_detail.html', {'appointment': appointment})


@login_required
def appointment_create(request):
    """Create a new appointment"""
    if request.method == 'POST':
        form = AppointmentForm(request.POST)
        if form.is_valid():
            appointment = form.save()
            messages.success(request, "Appointment scheduled successfully!")
            return redirect('appointment_detail', pk=appointment.pk)
    else:
        form = AppointmentForm()
    return render(request, 'hospital/appointment_form.html', {'form': form, 'title': 'Schedule New Appointment'})


@login_required
def appointment_update(request, pk):
    """Update an existing appointment"""
    appointment = get_object_or_404(Appointment, pk=pk)
    if request.method == 'POST':
        form = AppointmentForm(request.POST, instance=appointment)
        if form.is_valid():
            appointment = form.save()
            messages.success(request, "Appointment updated successfully!")
            return redirect('appointment_detail', pk=appointment.pk)
    else:
        form = AppointmentForm(instance=appointment)
    return render(request, 'hospital/appointment_form.html', {
        'form': form,
        'title': 'Edit Appointment',
        'appointment': appointment
    })


@login_required
def appointment_delete(request, pk):
    """Delete an appointment"""
    appointment = get_object_or_404(Appointment, pk=pk)
    if request.method == 'POST':
        appointment.delete()
        messages.success(request, "Appointment deleted successfully!")
        return redirect('appointment_list')
    return render(request, 'hospital/appointment_confirm_delete.html', {'appointment': appointment})
