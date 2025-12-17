// Data Service Layer - Manages all data with localStorage persistence

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  phone: string;
  email: string;
  bloodType: string;
  address?: string;
  lastVisit?: string;
  status: 'Active' | 'Recovered' | 'Inactive';
  createdAt: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  email: string;
  phone: string;
  experience: string;
  availability: string;
  status: 'Available' | 'Busy' | 'On Leave';
  patients?: number;
  rating?: number;
  createdAt: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  type: 'Check-up' | 'Follow-up' | 'Consultation' | 'Lab Results' | 'Emergency';
  status: 'Pending' | 'Confirmed' | 'Cancelled' | 'Completed';
  notes?: string;
  createdAt: string;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  recordType: 'Diagnosis' | 'Prescription' | 'Lab Result';
  diagnosis?: string;
  medication?: string;
  dosage?: string;
  labResults?: string;
  notes?: string;
  startDate?: string;
  endDate?: string;
  status: 'Active' | 'Completed' | 'Archived';
  date: string;
  createdAt: string;
}

export interface Invoice {
  id: string;
  patientId: string;
  patientName: string;
  appointmentId?: string;
  service: string;
  amount: number;
  date: string;
  dueDate: string;
  status: 'Paid' | 'Pending' | 'Overdue';
  items?: InvoiceItem[];
  createdAt: string;
}

export interface InvoiceItem {
  description: string;
  quantity: number;
  price: number;
}

export interface Feedback {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  rating: number;
  category: 'Service' | 'Wait Time' | 'Facility' | 'Billing' | 'Doctor' | 'Other';
  message: string;
  status: 'Pending' | 'Responded';
  response?: string;
  respondedBy?: string;
  respondedAt?: string;
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  role: 'admin' | 'doctor' | 'patient';
  phone?: string;
  createdAt: string;
}

class DataService {
  private storageKey = 'healthcare_db';

  private getStorage() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        const data = JSON.parse(stored);
        // Check if we need to migrate old data with default names to new Rwandan names
        if (data.patients) {
          const hasOldNames = data.patients.some((p: Patient) => 
            p.name === 'Alice Thompson' || p.name === 'James Wilson' || p.name === 'Sophie Brown' ||
            p.name === 'John Doe'
          );
          if (hasOldNames || !data.patients.length) {
            // Reset to default data with Rwandan names
            return this.getDefaultData();
          }
        }
        if (data.users) {
          const hasOldUserNames = data.users.some((u: User) => 
            u.name === 'John Doe' || u.name === 'Admin User' || u.name === 'Dr. Smith'
          );
          if (hasOldUserNames) {
            // Update users with Rwandan names
            const defaultUsers = this.getDefaultUsers(new Date().toISOString());
            data.users = defaultUsers;
            this.saveStorage(data);
          }
        }
        if (data.doctors) {
          const hasOldDoctorNames = data.doctors.some((d: Doctor) => 
            d.name.includes('Sarah Wilson') || d.name.includes('Michael Chen') || 
            d.name.includes('James Brown') || d.name.includes('Emily Davis')
          );
          if (hasOldDoctorNames || !data.doctors.length) {
            // Update doctors with Rwandan names
            const defaultDoctors = this.getDefaultDoctors(new Date().toISOString());
            data.doctors = defaultDoctors;
            this.saveStorage(data);
          }
        }
        return data;
      }
    } catch (error) {
      console.error('Error reading from localStorage:', error);
    }
    return this.getDefaultData();
  }

  private getDefaultData() {
    const now = new Date().toISOString();
    return {
      patients: this.getDefaultPatients(now),
      doctors: this.getDefaultDoctors(now),
      appointments: [],
      records: [],
      invoices: [],
      feedback: [],
      users: this.getDefaultUsers(now),
    };
  }

  private getDefaultPatients(now: string): Patient[] {
    return [
      {
        id: 'P001',
        name: 'Mukamana Immaculée',
        age: 34,
        gender: 'Female',
        phone: '+250 788 123 456',
        email: 'mukamana.immaculee@email.com',
        bloodType: 'A+',
        lastVisit: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: 'Active',
        createdAt: now,
      },
      {
        id: 'P002',
        name: 'Nkurunziza Jean de Dieu',
        age: 45,
        gender: 'Male',
        phone: '+250 788 234 567',
        email: 'nkurunziza.jean@email.com',
        bloodType: 'O-',
        lastVisit: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: 'Active',
        createdAt: now,
      },
      {
        id: 'P003',
        name: 'Mukeshimana Grace',
        age: 28,
        gender: 'Female',
        phone: '+250 788 345 678',
        email: 'mukeshimana.grace@email.com',
        bloodType: 'B+',
        lastVisit: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: 'Recovered',
        createdAt: now,
      },
    ];
  }

  private getDefaultDoctors(now: string): Doctor[] {
    return [
      {
        id: 'D001',
        name: 'Dr. Uwimana Marie Claire',
        specialization: 'Cardiologist',
        email: 'uwimana.marie@hospital.com',
        phone: '+250 788 456 789',
        experience: '12 years',
        availability: 'Mon-Fri',
        status: 'Available',
        patients: 245,
        rating: 4.9,
        createdAt: now,
      },
      {
        id: 'D002',
        name: 'Dr. Niyonsenga Fabrice',
        specialization: 'Neurologist',
        email: 'niyonsenga.fabrice@hospital.com',
        phone: '+250 788 567 890',
        experience: '8 years',
        availability: 'Mon-Thu',
        status: 'Available',
        patients: 189,
        rating: 4.8,
        createdAt: now,
      },
      {
        id: 'D003',
        name: 'Dr. Uwizeyimana Constance',
        specialization: 'Orthopedic',
        email: 'uwizeyimana.constance@hospital.com',
        phone: '+250 788 678 901',
        experience: '15 years',
        availability: 'Tue-Sat',
        status: 'On Leave',
        patients: 312,
        rating: 4.9,
        createdAt: now,
      },
      {
        id: 'D004',
        name: 'Dr. Mukamana Solange',
        specialization: 'Pediatrician',
        email: 'mukamana.solange@hospital.com',
        phone: '+250 788 789 012',
        experience: '6 years',
        availability: 'Mon-Fri',
        status: 'Available',
        patients: 156,
        rating: 4.7,
        createdAt: now,
      },
    ];
  }

  private getDefaultUsers(now: string): User[] {
    return [
      {
        id: 'admin-1',
        email: 'admin@hospital.com',
        password: 'admin123',
        name: 'Mukamana Emmanuel',
        role: 'admin',
        createdAt: now,
      },
      {
        id: 'doctor-1',
        email: 'doctor@hospital.com',
        password: 'doctor123',
        name: 'Dr. Nkurunziza Jean Paul',
        role: 'doctor',
        phone: '+250 788 123 789',
        createdAt: now,
      },
      {
        id: 'patient-1',
        email: 'patient@email.com',
        password: 'patient123',
        name: 'Uwimana Patrick',
        role: 'patient',
        phone: '+250 788 234 890',
        createdAt: now,
      },
    ];
  }

  private saveStorage(data: any) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }

  // Patient Methods
  getPatients(): Patient[] {
    const data = this.getStorage();
    return data.patients || [];
  }

  getPatient(id: string): Patient | undefined {
    const patients = this.getPatients();
    return patients.find(p => p.id === id);
  }

  addPatient(patient: Omit<Patient, 'id' | 'createdAt'>): Patient {
    const data = this.getStorage();
    const newPatient: Patient = {
      ...patient,
      id: `P${String(data.patients.length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString(),
    };
    data.patients.push(newPatient);
    this.saveStorage(data);
    return newPatient;
  }

  updatePatient(id: string, updates: Partial<Patient>): Patient | null {
    const data = this.getStorage();
    const index = data.patients.findIndex((p: Patient) => p.id === id);
    if (index === -1) return null;
    data.patients[index] = { ...data.patients[index], ...updates };
    this.saveStorage(data);
    return data.patients[index];
  }

  deletePatient(id: string): boolean {
    const data = this.getStorage();
    const index = data.patients.findIndex((p: Patient) => p.id === id);
    if (index === -1) return false;
    data.patients.splice(index, 1);
    this.saveStorage(data);
    return true;
  }

  // Doctor Methods
  getDoctors(): Doctor[] {
    const data = this.getStorage();
    return data.doctors || [];
  }

  getDoctor(id: string): Doctor | undefined {
    const doctors = this.getDoctors();
    return doctors.find(d => d.id === id);
  }

  addDoctor(doctor: Omit<Doctor, 'id' | 'createdAt' | 'patients' | 'rating'>): Doctor {
    const data = this.getStorage();
    const newDoctor: Doctor = {
      ...doctor,
      id: `D${String(data.doctors.length + 1).padStart(3, '0')}`,
      patients: 0,
      rating: 5.0,
      createdAt: new Date().toISOString(),
    };
    data.doctors.push(newDoctor);
    this.saveStorage(data);
    return newDoctor;
  }

  updateDoctor(id: string, updates: Partial<Doctor>): Doctor | null {
    const data = this.getStorage();
    const index = data.doctors.findIndex((d: Doctor) => d.id === id);
    if (index === -1) return null;
    data.doctors[index] = { ...data.doctors[index], ...updates };
    this.saveStorage(data);
    return data.doctors[index];
  }

  deleteDoctor(id: string): boolean {
    const data = this.getStorage();
    const index = data.doctors.findIndex((d: Doctor) => d.id === id);
    if (index === -1) return false;
    data.doctors.splice(index, 1);
    this.saveStorage(data);
    return true;
  }

  // Appointment Methods
  getAppointments(): Appointment[] {
    const data = this.getStorage();
    return data.appointments || [];
  }

  getAppointment(id: string): Appointment | undefined {
    const appointments = this.getAppointments();
    return appointments.find(a => a.id === id);
  }

  addAppointment(appointment: Omit<Appointment, 'id' | 'createdAt'>): Appointment {
    const data = this.getStorage();
    const newAppointment: Appointment = {
      ...appointment,
      id: `A${String(data.appointments.length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString(),
    };
    data.appointments.push(newAppointment);
    this.saveStorage(data);
    return newAppointment;
  }

  updateAppointment(id: string, updates: Partial<Appointment>): Appointment | null {
    const data = this.getStorage();
    const index = data.appointments.findIndex((a: Appointment) => a.id === id);
    if (index === -1) return null;
    data.appointments[index] = { ...data.appointments[index], ...updates };
    this.saveStorage(data);
    return data.appointments[index];
  }

  deleteAppointment(id: string): boolean {
    const data = this.getStorage();
    const index = data.appointments.findIndex((a: Appointment) => a.id === id);
    if (index === -1) return false;
    data.appointments.splice(index, 1);
    this.saveStorage(data);
    return true;
  }

  // Medical Record Methods
  getRecords(): MedicalRecord[] {
    const data = this.getStorage();
    return data.records || [];
  }

  getRecord(id: string): MedicalRecord | undefined {
    const records = this.getRecords();
    return records.find(r => r.id === id);
  }

  addRecord(record: Omit<MedicalRecord, 'id' | 'createdAt'>): MedicalRecord {
    const data = this.getStorage();
    const newRecord: MedicalRecord = {
      ...record,
      id: `R${String(data.records.length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString(),
    };
    data.records.push(newRecord);
    this.saveStorage(data);
    return newRecord;
  }

  updateRecord(id: string, updates: Partial<MedicalRecord>): MedicalRecord | null {
    const data = this.getStorage();
    const index = data.records.findIndex((r: MedicalRecord) => r.id === id);
    if (index === -1) return null;
    data.records[index] = { ...data.records[index], ...updates };
    this.saveStorage(data);
    return data.records[index];
  }

  deleteRecord(id: string): boolean {
    const data = this.getStorage();
    const index = data.records.findIndex((r: MedicalRecord) => r.id === id);
    if (index === -1) return false;
    data.records.splice(index, 1);
    this.saveStorage(data);
    return true;
  }

  // Invoice Methods
  getInvoices(): Invoice[] {
    const data = this.getStorage();
    return data.invoices || [];
  }

  getInvoice(id: string): Invoice | undefined {
    const invoices = this.getInvoices();
    return invoices.find(i => i.id === id);
  }

  addInvoice(invoice: Omit<Invoice, 'id' | 'createdAt'>): Invoice {
    const data = this.getStorage();
    const newInvoice: Invoice = {
      ...invoice,
      id: `INV${String(data.invoices.length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString(),
    };
    data.invoices.push(newInvoice);
    this.saveStorage(data);
    return newInvoice;
  }

  updateInvoice(id: string, updates: Partial<Invoice>): Invoice | null {
    const data = this.getStorage();
    const index = data.invoices.findIndex((i: Invoice) => i.id === id);
    if (index === -1) return null;
    data.invoices[index] = { ...data.invoices[index], ...updates };
    this.saveStorage(data);
    return data.invoices[index];
  }

  deleteInvoice(id: string): boolean {
    const data = this.getStorage();
    const index = data.invoices.findIndex((i: Invoice) => i.id === id);
    if (index === -1) return false;
    data.invoices.splice(index, 1);
    this.saveStorage(data);
    return true;
  }

  // Generate invoice from appointment
  generateInvoiceFromAppointment(appointmentId: string, service: string, amount: number): Invoice {
    const appointment = this.getAppointment(appointmentId);
    if (!appointment) throw new Error('Appointment not found');

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 15); // 15 days from now

    return this.addInvoice({
      patientId: appointment.patientId,
      patientName: appointment.patientName,
      appointmentId,
      service,
      amount,
      date: new Date().toISOString().split('T')[0],
      dueDate: dueDate.toISOString().split('T')[0],
      status: 'Pending',
      items: [{ description: service, quantity: 1, price: amount }],
    });
  }

  // Feedback Methods
  getFeedback(): Feedback[] {
    const data = this.getStorage();
    return data.feedback || [];
  }

  getFeedbackItem(id: string): Feedback | undefined {
    const feedback = this.getFeedback();
    return feedback.find(f => f.id === id);
  }

  addFeedback(feedback: Omit<Feedback, 'id' | 'createdAt'>): Feedback {
    const data = this.getStorage();
    const newFeedback: Feedback = {
      ...feedback,
      id: `F${String(data.feedback.length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString(),
    };
    data.feedback.push(newFeedback);
    this.saveStorage(data);
    return newFeedback;
  }

  updateFeedback(id: string, updates: Partial<Feedback>): Feedback | null {
    const data = this.getStorage();
    const index = data.feedback.findIndex((f: Feedback) => f.id === id);
    if (index === -1) return null;
    data.feedback[index] = { ...data.feedback[index], ...updates };
    this.saveStorage(data);
    return data.feedback[index];
  }

  deleteFeedback(id: string): boolean {
    const data = this.getStorage();
    const index = data.feedback.findIndex((f: Feedback) => f.id === id);
    if (index === -1) return false;
    data.feedback.splice(index, 1);
    this.saveStorage(data);
    return true;
  }

  // User Methods
  getUsers(): User[] {
    const data = this.getStorage();
    return data.users || [];
  }

  getUserByEmail(email: string): User | undefined {
    const users = this.getUsers();
    return users.find(u => u.email === email);
  }

  async registerUser(
    email: string,
    password: string,
    name: string,
    role: 'patient',
    phone?: string
  ): Promise<{ success: boolean; error?: string; user?: User }> {
    // Check if user already exists
    const existingUser = this.getUserByEmail(email);
    if (existingUser) {
      return { success: false, error: 'Email already registered' };
    }

    // Hash password before storing
    const { hashPassword } = await import('@/lib/security');
    const hashedPassword = await hashPassword(password);

    // Create new user
    const data = this.getStorage();
    const newUser: User = {
      id: `user-${Date.now()}`,
      email,
      password: hashedPassword,
      name,
      role,
      phone,
      createdAt: new Date().toISOString(),
    };

    data.users.push(newUser);

    // If registering as patient, also create a patient record
    if (role === 'patient') {
      const newPatient: Patient = {
        id: `P${String(data.patients.length + 1).padStart(3, '0')}`,
        name,
        age: 0, // Will be updated later
        gender: 'Male',
        phone: phone || '',
        email,
        bloodType: 'A+',
        status: 'Active',
        createdAt: new Date().toISOString(),
      };
      data.patients.push(newPatient);
    }

    this.saveStorage(data);

    const { password: _, ...userWithoutPassword } = newUser;
    return { success: true, user: userWithoutPassword as User };
  }

  async authenticate(email: string, password: string): Promise<User | null> {
    const user = this.getUserByEmail(email);
    if (user) {
      // For existing plain text passwords, check both plain text and hashed
      // This allows migration from plain text to hashed passwords
      const { hashPassword, verifyPassword } = await import('@/lib/security');
      
      // Try plain text match first (for backward compatibility during migration)
      if (user.password === password) {
        // If plain text matches, hash it and save for future use
        const hashedPassword = await hashPassword(password);
        this.updateUserPassword(user.id, hashedPassword);
        const { password: _, ...userWithoutPassword } = user;
        return user as User;
      }
      
      // Try hashed password match
      const isValid = await verifyPassword(password, user.password);
      if (isValid) {
        const { password: _, ...userWithoutPassword } = user;
        return user as User;
      }
    }
    return null;
  }

  private updateUserPassword(userId: string, hashedPassword: string): void {
    const data = this.getStorage();
    const index = data.users.findIndex((u: User) => u.id === userId);
    if (index !== -1) {
      data.users[index].password = hashedPassword;
      this.saveStorage(data);
    }
  }
}

export const dataService = new DataService();

