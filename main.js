// ============================================
// SMOOTH SCROLL NAVIGATION & UTILITIES
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.15)';
            } else {
                navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
            }
        });
    }
});

// ============================================
// CONTACT FORM HANDLER
// ============================================
window.handleContactForm = function(e) {
    e.preventDefault();
    alert('✅ Thank you for your message! We will get back to you within 24 hours.');
    e.target.reset();
};

window.scrollToAuth = function() {
    document.getElementById('auth').scrollIntoView({ behavior: 'smooth' });
};

// ============================================
// FIREBASE CONFIGURATION
// ============================================
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { 
    getAuth, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { 
    getFirestore, 
    collection, 
    addDoc, 
    doc, 
    setDoc, 
    getDoc, 
    getDocs, 
    updateDoc, 
    query, 
    where, 
    orderBy,
    serverTimestamp
} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// Firebase config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY_HERE",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "YOUR_MEASUREMENT_ID"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// ============================================
// GLOBAL VARIABLES
// ============================================
let currentUser = null;
let userType = 'user';
let selectedCylinder = null;
let selectedCylinderPrice = 0;
let selectedPayment = null;

// ============================================
// AUTH STATE OBSERVER
// ============================================
onAuthStateChanged(auth, async (user) => {
    console.log('🔄 Auth state changed:', user ? user.email : 'No user');
    
    if (user) {
        console.log('👤 User authenticated, UID:', user.uid);
        
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        
        if (userDoc.exists()) {
            currentUser = { uid: user.uid, ...userDoc.data() };
            console.log('✅ User data loaded:', currentUser.userType, currentUser.email);
            
            document.getElementById('auth').classList.add('hidden');
            document.getElementById('auth').classList.add('hidden');
            
            // Hide all landing page sections when logged in
            ['home', 'about', 'auth'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.classList.add('hidden');
            });
            const footer = document.querySelector('.footer');
            if (footer) footer.classList.add('hidden');
            
            
            if (currentUser.userType === 'admin') {
                console.log('🔧 Loading admin panel');
                document.getElementById('adminPanel').classList.remove('hidden');
                document.getElementById('userPanel').classList.add('hidden');
                await loadAdminData();
            } else {
                console.log('👤 Loading user panel');
                document.getElementById('userPanel').classList.remove('hidden');
                document.getElementById('adminPanel').classList.add('hidden');
                await loadUserData();
            }
        } else {
            console.error('❌ User document not found in Firestore!');
            alert('⚠️ User data not found! Please contact support or re-register.');
            await signOut(auth);
        }
    } else {
        console.log('🚪 No user logged in, showing auth section');
        document.getElementById('auth').classList.remove('hidden');
        // Show landing page sections
        ['home', 'about', 'auth'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.classList.remove('hidden');
        });
        const footer = document.querySelector('.footer');
        if (footer) footer.classList.remove('hidden');
        document.getElementById('userPanel').classList.add('hidden');
        document.getElementById('adminPanel').classList.add('hidden');
        currentUser = null;
    }
});

// ============================================
// USER TYPE SELECTION
// ============================================
window.selectUserType = function(type) {
    userType = type;
    document.querySelectorAll('.user-type-card').forEach(card => {
        card.classList.remove('selected');
    });
    event.target.closest('.user-type-card').classList.add('selected');
};

// ============================================
// FORM TOGGLING
// ============================================
window.showRegister = function() {
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('registerForm').classList.remove('hidden');
};

window.showLogin = function() {
    document.getElementById('registerForm').classList.add('hidden');
    document.getElementById('loginForm').classList.remove('hidden');
};

window.scrollToAuth = function() {
    document.getElementById('auth').scrollIntoView({ behavior: 'smooth' });
};

// ============================================
// DEMO ACCOUNT AUTOFILL
// ============================================
window.fillDemoUser = function() {
    document.getElementById('loginEmail').value = 'user@demo.com';
    document.getElementById('loginPassword').value = 'demo123';
    document.querySelectorAll('.user-type-card')[0].click();
};

window.fillDemoAdmin = function() {
    document.getElementById('loginEmail').value = 'admin@demo.com';
    document.getElementById('loginPassword').value = 'demo123';
    document.querySelectorAll('.user-type-card')[1].click();
};

// ============================================
// REGISTRATION
// ============================================
window.handleRegister = async function(e) {
    e.preventDefault();
    
    const firstName = document.getElementById('regFirstName').value.trim();
    const lastName = document.getElementById('regLastName').value.trim();
    const email = document.getElementById('regEmail').value.trim().toLowerCase(); // ✅ Force lowercase
    const phone = document.getElementById('regPhone').value.trim();
    const address = document.getElementById('regAddress').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;

    // Validation
    if (password !== confirmPassword) {
        showAlert('registerError', '❌ Passwords do not match!');
        return;
    }

    if (password.length < 6) {
        showAlert('registerError', '❌ Password must be at least 6 characters!');
        return;
    }

    const btn = document.getElementById('registerBtnText');
    btn.innerHTML = '<span class="loading"></span> Creating Account...';

    try {
        // Create Firebase Auth user
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        console.log('✅ User created in Auth:', user.uid);

        // Create Firestore user document with the SAME UID
        await setDoc(doc(db, 'users', user.uid), {
            email: email,
            firstName: firstName,
            lastName: lastName,
            phone: phone,
            address: address,
            userType: 'user',
            totalBookings: 0,
            totalSpent: 0,
            createdAt: serverTimestamp()
        });

        console.log('✅ User document created in Firestore');

        showAlert('registerSuccess', '✅ Account created successfully! Redirecting to dashboard...');
        
        // User is now logged in automatically
        // The onAuthStateChanged observer will handle showing the user panel

    } catch (error) {
        console.error('Registration error:', error);
        let errorMessage = '❌ Registration failed!';
        
        if (error.code === 'auth/email-already-in-use') {
            errorMessage = '❌ This email is already registered! Please login.';
        } else if (error.code === 'auth/invalid-email') {
            errorMessage = '❌ Invalid email address!';
        } else if (error.code === 'auth/weak-password') {
            errorMessage = '❌ Password is too weak!';
        } else if (error.code === 'auth/network-request-failed') {
            errorMessage = '❌ Network error! Check your connection.';
        } else {
            errorMessage = '❌ Registration failed: ' + error.message;
        }
        
        showAlert('registerError', errorMessage);
        btn.textContent = 'Create My Account';
    }
};

// ============================================
// LOGIN
// ============================================
window.handleLogin = async function(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim().toLowerCase(); // ✅ Force lowercase
    const password = document.getElementById('loginPassword').value;

    const btn = document.getElementById('loginBtnText');
    btn.innerHTML = '<span class="loading"></span> Logging in...';

    try {
        console.log('🔐 Attempting login for:', email);
        
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        console.log('✅ Auth successful, UID:', user.uid);

        // Get user data from Firestore
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        
        if (!userDoc.exists()) {
            console.error('❌ User document not found in Firestore');
            await signOut(auth);
            showAlert('loginError', '❌ User data not found! Please contact support.');
            btn.textContent = 'Login to Account';
            return;
        }

        const userData = userDoc.data();
        console.log('✅ User data loaded:', userData.userType);

        // Check user type match
        if (userType === 'admin' && userData.userType !== 'admin') {
            await signOut(auth);
            showAlert('loginError', '❌ You are not authorized as an admin!');
            btn.textContent = 'Login to Account';
            return;
        }

        if (userType === 'user' && userData.userType === 'admin') {
            await signOut(auth);
            showAlert('loginError', '❌ Please use Admin Login!');
            btn.textContent = 'Login to Account';
            return;
        }

        console.log('✅ Login successful!');
        // Success - auth observer handles redirect

    } catch (error) {
        console.error('Login error:', error);
        let errorMessage = '❌ Invalid email or password!';
        
        if (error.code === 'auth/user-not-found') {
            errorMessage = '❌ No account found! Please register first.';
        } else if (error.code === 'auth/wrong-password') {
            errorMessage = '❌ Incorrect password!';
        } else if (error.code === 'auth/invalid-email') {
            errorMessage = '❌ Invalid email format!';
        } else if (error.code === 'auth/too-many-requests') {
            errorMessage = '❌ Too many attempts! Try again later.';
        } else if (error.code === 'auth/network-request-failed') {
            errorMessage = '❌ Network error! Check connection.';
        } else if (error.code === 'auth/invalid-credential') {
            errorMessage = '❌ Invalid credentials! Check email and password.';
        } else {
            errorMessage = '❌ Login failed: ' + error.message;
        }
        
        showAlert('loginError', errorMessage);
        btn.textContent = 'Login to Account';
    }
};

// ============================================
// LOGOUT
// ============================================
window.handleLogout = async function() {
    if (confirm('Are you sure you want to logout?')) {
        try {
            await signOut(auth);
            // Show landing page sections again
            ['home', 'about', 'auth'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.classList.remove('hidden');
            });
            const footer = document.querySelector('.footer');
            if (footer) footer.classList.remove('hidden');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } catch (error) {
            console.error('Logout error:', error);
            alert('Failed to logout. Please try again.');
        }
    }
};

// ============================================
// LOAD USER DATA
// ============================================
async function loadUserData() {
    // Sidebar
    document.getElementById('sidebarUserName').textContent = `${currentUser.firstName} ${currentUser.lastName}`;
    document.getElementById('sidebarUserEmail').textContent = currentUser.email;
    
    // Dashboard
    document.getElementById('dashboardUserName').textContent = currentUser.firstName;
    
    // Profile
    document.getElementById('profileFirstName').value = currentUser.firstName;
    document.getElementById('profileLastName').value = currentUser.lastName;
    document.getElementById('profileEmail').value = currentUser.email;
    document.getElementById('profilePhone').value = currentUser.phone;
    document.getElementById('profileAddress').value = currentUser.address;
    
    // Booking form
    document.getElementById('deliveryAddress').value = currentUser.address;
    document.getElementById('deliveryPhone').value = currentUser.phone;

    await loadUserBookings();
}

// ============================================
// LOAD USER BOOKINGS
// ============================================
async function loadUserBookings() {
    try {
        const q = query(
            collection(db, 'bookings'), 
            where('userId', '==', currentUser.uid),
            orderBy('createdAt', 'desc')
        );
        
        const querySnapshot = await getDocs(q);
        const bookings = [];
        
        querySnapshot.forEach((doc) => {
            bookings.push({ id: doc.id, ...doc.data() });
        });

        let pending = 0, approved = 0, totalSpent = 0;

        bookings.forEach(b => {
            if (b.status === 'pending') pending++;
            if (b.status === 'approved') approved++;
            totalSpent += b.amount || 0;
        });

        // Update stats
        document.getElementById('userTotalBookings').textContent = bookings.length;
        document.getElementById('userPendingOrders').textContent = pending;
        document.getElementById('userApprovedOrders').textContent = approved;
        document.getElementById('userTotalSpent').textContent = totalSpent.toLocaleString();

        // Update table
        const tbody = document.getElementById('userBookingTable');
        tbody.innerHTML = '';

        if (bookings.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No bookings found. Book your first cylinder! 🔥</td></tr>';
        } else {
            bookings.forEach(b => {
                const date = b.createdAt ? new Date(b.createdAt.seconds * 1000).toLocaleDateString() : 'N/A';
                const deliveryDate = b.deliveryDate || 'Not set';
                
                tbody.innerHTML += `
                    <tr>
                        <td><strong>#${b.id.substring(0, 8).toUpperCase()}</strong></td>
                        <td>${b.cylinderType}</td>
                        <td>${date}</td>
                        <td>${deliveryDate}</td>
                        <td><strong>₹${b.amount}</strong></td>
                        <td>${b.paymentMethod.toUpperCase()}</td>
                        <td><span class="status-badge status-${b.status}">${b.status.toUpperCase()}</span></td>
                    </tr>
                `;
            });
        }

        // Recent activity
        const recent = document.getElementById('recentActivityUser');
        if (bookings.length > 0) {
            const top3 = bookings.slice(0, 3);
            recent.innerHTML = top3.map(b => `
                <div style="padding: 15px; border-left: 4px solid var(--primary); margin-bottom: 15px; background: #f8fafc; border-radius: 10px;">
                    <strong>#${b.id.substring(0, 8).toUpperCase()}</strong> - ${b.cylinderType} - <strong>₹${b.amount}</strong>
                    <span class="status-badge status-${b.status}" style="margin-left: 10px;">${b.status.toUpperCase()}</span>
                    <div style="color: var(--gray); font-size: 13px; margin-top: 8px;">
                        📅 ${b.createdAt ? new Date(b.createdAt.seconds * 1000).toLocaleDateString() : 'N/A'}
                    </div>
                </div>
            `).join('');
        } else {
            recent.innerHTML = '<p class="empty-state">No recent bookings</p>';
        }

    } catch (error) {
        console.error('Error loading bookings:', error);
    }
}

// ============================================
// CYLINDER SELECTION
// ============================================
window.selectCylinder = function(element, type, price) {
    document.querySelectorAll('.cylinder-card').forEach(card => {
        card.classList.remove('selected');
    });
    element.classList.add('selected');
    selectedCylinder = type;
    selectedCylinderPrice = price;
};

// ============================================
// PAYMENT SELECTION
// ============================================
window.selectPayment = function(element, method) {
    document.querySelectorAll('.payment-card').forEach(card => {
        card.classList.remove('selected');
    });
    element.classList.add('selected');
    selectedPayment = method;
};

// ============================================
// HANDLE BOOKING
// ============================================
window.handleBooking = async function(e) {
    e.preventDefault();

    if (!selectedCylinder) {
        showAlert('bookingError', '⚠️ Please select a cylinder type!');
        return;
    }

    if (!selectedPayment) {
        showAlert('bookingError', '⚠️ Please select a payment method!');
        return;
    }

    const deliveryAddress = document.getElementById('deliveryAddress').value;
    const deliveryDate = document.getElementById('deliveryDate').value;
    const deliveryPhone = document.getElementById('deliveryPhone').value;
    const specialInstructions = document.getElementById('specialInstructions').value;

    // Show QR code for UPI/Paytm
    if (selectedPayment === 'upi' || selectedPayment === 'paytm') {
        showQRModal(selectedCylinderPrice);
        return;
    }

    // COD - Direct booking
    await createBooking({
        deliveryAddress,
        deliveryDate,
        deliveryPhone,
        specialInstructions
    });
};

// ============================================
// CREATE BOOKING
// ============================================
async function createBooking(data) {
    const btn = document.getElementById('bookingBtnText');
    btn.innerHTML = '<span class="loading"></span> Processing...';

    try {
        const bookingData = {
            userId: currentUser.uid,
            userName: `${currentUser.firstName} ${currentUser.lastName}`,
            userEmail: currentUser.email,
            cylinderType: selectedCylinder,
            amount: selectedCylinderPrice,
            paymentMethod: selectedPayment,
            deliveryAddress: data.deliveryAddress,
            deliveryDate: data.deliveryDate,
            contactPhone: data.deliveryPhone,
            specialInstructions: data.specialInstructions || '',
            status: 'pending',
            createdAt: serverTimestamp()
        };

        const docRef = await addDoc(collection(db, 'bookings'), bookingData);

        // Update user stats
        await updateDoc(doc(db, 'users', currentUser.uid), {
            totalBookings: (currentUser.totalBookings || 0) + 1,
            totalSpent: (currentUser.totalSpent || 0) + selectedCylinderPrice
        });

        showAlert('bookingSuccess', `🎉 Booking confirmed! Order ID: #${docRef.id.substring(0, 8).toUpperCase()}`);
        
        // Show fake confirmation
        showFakeNotification();

        setTimeout(() => {
            document.querySelector('#userBooking form').reset();
            document.querySelectorAll('.cylinder-card, .payment-card').forEach(c => c.classList.remove('selected'));
            selectedCylinder = null;
            selectedPayment = null;
            loadUserBookings();
            showUserTab('userHistory');
        }, 2500);

    } catch (error) {
        console.error('Booking error:', error);
        showAlert('bookingError', '❌ Failed to create booking. Please try again.');
    } finally {
        btn.innerHTML = '🚀 Confirm Booking';
    }
}

// ============================================
// QR CODE MODAL
// ============================================
function showQRModal(amount) {
    const modal = document.getElementById('qrModal');
    const qrContainer = document.getElementById('qrCodeContainer');
    document.getElementById('qrAmount').textContent = amount;
    
    // Generate QR Code using QRCode.js library
    qrContainer.innerHTML = '';
    
    // Import QRCode library dynamically
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';
    script.onload = () => {
        new QRCode(qrContainer, {
            text: `upi://pay?pa=gasgo@paytm&pn=GasGo&am=${amount}&cu=INR&tn=Cylinder Booking`,
            width: 250,
            height: 250
        });
    };
    document.head.appendChild(script);
    
    modal.classList.remove('hidden');
}

window.closeQRModal = function() {
    document.getElementById('qrModal').classList.add('hidden');
};

window.confirmPayment = async function() {
    closeQRModal();
    
    const deliveryAddress = document.getElementById('deliveryAddress').value;
    const deliveryDate = document.getElementById('deliveryDate').value;
    const deliveryPhone = document.getElementById('deliveryPhone').value;
    const specialInstructions = document.getElementById('specialInstructions').value;

    await createBooking({
        deliveryAddress,
        deliveryDate,
        deliveryPhone,
        specialInstructions
    });
};

// ============================================
// FAKE NOTIFICATIONS
// ============================================
function showFakeNotification() {
    setTimeout(() => {
        alert('✅ Confirmation Email Sent!\n📧 Email: ' + currentUser.email + '\n📱 SMS: ' + currentUser.phone);
    }, 1000);
}

// ============================================
// UPDATE PROFILE
// ============================================
window.updateProfile = async function(e) {
    e.preventDefault();

    const firstName = document.getElementById('profileFirstName').value;
    const lastName = document.getElementById('profileLastName').value;
    const phone = document.getElementById('profilePhone').value;
    const address = document.getElementById('profileAddress').value;

    const btn = document.getElementById('profileBtnText');
    btn.innerHTML = '<span class="loading"></span> Updating...';

    try {
        await updateDoc(doc(db, 'users', currentUser.uid), {
            firstName,
            lastName,
            phone,
            address
        });

        currentUser.firstName = firstName;
        currentUser.lastName = lastName;
        currentUser.phone = phone;
        currentUser.address = address;

        showAlert('profileSuccess', '✅ Profile updated successfully!');
        loadUserData();

    } catch (error) {
        console.error('Profile update error:', error);
        alert('❌ Failed to update profile.');
    } finally {
        btn.innerHTML = '💾 Update Profile';
    }
};

// ============================================
// TAB NAVIGATION
// ============================================
window.showUserTab = function(tabName) {
    document.querySelectorAll('#userPanel .tab-content').forEach(tab => {
        tab.classList.add('hidden');
    });
    document.querySelectorAll('#userPanel .nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    document.getElementById(tabName).classList.remove('hidden');
    const navItem = document.querySelector(`#userPanel [data-tab="${tabName}"]`);
    if (navItem) navItem.classList.add('active');

    if (tabName === 'userHistory') loadUserBookings();
};

window.showAdminTab = function(tabName) {
    document.querySelectorAll('#adminPanel .tab-content').forEach(tab => {
        tab.classList.add('hidden');
    });
    document.querySelectorAll('#adminPanel .nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    document.getElementById(tabName).classList.remove('hidden');
    const navItem = document.querySelector(`#adminPanel [data-tab="${tabName}"]`);
    if (navItem) navItem.classList.add('active');

    if (tabName === 'adminBookings') loadAdminData();
    if (tabName === 'adminUsers') loadAllUsers();
};

// ============================================
// LOAD ADMIN DATA
// ============================================
async function loadAdminData() {
    try {
        const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const bookings = [];
        
        querySnapshot.forEach((doc) => {
            bookings.push({ id: doc.id, ...doc.data() });
        });

        let pending = 0, totalRevenue = 0;

        bookings.forEach(b => {
            if (b.status === 'pending') pending++;
            if (b.status === 'approved' || b.status === 'delivered') {
                totalRevenue += b.amount || 0;
            }
        });

        // Get users count - simplified query
        const usersQuery = query(collection(db, 'users'), where('userType', '==', 'user'));
        const usersSnap = await getDocs(usersQuery);

        // Update stats
        document.getElementById('adminTotalBookings').textContent = bookings.length;
        document.getElementById('adminPendingBookings').textContent = pending;
        document.getElementById('adminTotalUsers').textContent = usersSnap.size;
        document.getElementById('adminTotalRevenue').textContent = totalRevenue.toLocaleString();

        // Update table
        const tbody = document.getElementById('adminBookingsTable');
        tbody.innerHTML = '';

        if (bookings.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No bookings found</td></tr>';
        } else {
            bookings.forEach(b => {
                const date = b.createdAt ? new Date(b.createdAt.seconds * 1000).toLocaleDateString() : 'N/A';
                
                const actions = b.status === 'pending' 
                    ? `<button class="action-btn action-approve" onclick="approveBooking('${b.id}')">✓ Approve</button>
                       <button class="action-btn action-reject" onclick="rejectBooking('${b.id}')">✕ Reject</button>`
                    : '<span style="color: var(--gray);">—</span>';

                tbody.innerHTML += `
                    <tr>
                        <td><strong>#${b.id.substring(0, 8).toUpperCase()}</strong></td>
                        <td>${b.userName}</td>
                        <td>${b.cylinderType}</td>
                        <td>${date}</td>
                        <td><strong>₹${b.amount}</strong></td>
                        <td><span class="status-badge status-${b.status}">${b.status.toUpperCase()}</span></td>
                        <td>${actions}</td>
                    </tr>
                `;
            });
        }

        // Recent bookings
        const recent = document.getElementById('recentBookingsAdmin');
        if (bookings.length > 0) {
            const top5 = bookings.slice(0, 5);
            recent.innerHTML = top5.map(b => `
                <div style="padding: 15px; border-left: 4px solid var(--secondary); margin-bottom: 15px; background: #f8fafc; border-radius: 10px;">
                    <strong>#${b.id.substring(0, 8).toUpperCase()}</strong> - ${b.userName} - ${b.cylinderType} - <strong>₹${b.amount}</strong>
                    <span class="status-badge status-${b.status}" style="margin-left: 10px;">${b.status.toUpperCase()}</span>
                </div>
            `).join('');
        } else {
            recent.innerHTML = '<p class="empty-state">No recent bookings</p>';
        }

    } catch (error) {
        console.error('Error loading admin data:', error);
    }
}

// ============================================
// APPROVE/REJECT BOOKINGS
// ============================================
window.approveBooking = async function(bookingId) {
    try {
        await updateDoc(doc(db, 'bookings', bookingId), {
            status: 'approved'
        });
        
        alert('✅ Booking approved successfully!');
        loadAdminData();
    } catch (error) {
        console.error('Error approving:', error);
        alert('❌ Failed to approve booking.');
    }
};

window.rejectBooking = async function(bookingId) {
    if (confirm('Are you sure you want to reject this booking?')) {
        try {
            await updateDoc(doc(db, 'bookings', bookingId), {
                status: 'rejected'
            });
            
            alert('❌ Booking rejected.');
            loadAdminData();
        } catch (error) {
            console.error('Error rejecting:', error);
            alert('❌ Failed to reject booking.');
        }
    }
};

// ============================================
// LOAD ALL USERS
// ============================================
async function loadAllUsers() {
    try {
        // First try with orderBy, if it fails, get all users without ordering
        let querySnapshot;
        try {
            const q = query(collection(db, 'users'), where('userType', '==', 'user'), orderBy('createdAt', 'desc'));
            querySnapshot = await getDocs(q);
        } catch (indexError) {
            console.log('Index not ready, fetching without orderBy');
            const q = query(collection(db, 'users'), where('userType', '==', 'user'));
            querySnapshot = await getDocs(q);
        }
        
        const users = [];
        
        querySnapshot.forEach((doc) => {
            users.push({ id: doc.id, ...doc.data() });
        });

        // Sort manually if needed
        users.sort((a, b) => {
            if (!a.createdAt) return 1;
            if (!b.createdAt) return -1;
            return b.createdAt.seconds - a.createdAt.seconds;
        });

        const tbody = document.getElementById('adminUsersTable');
        tbody.innerHTML = '';

        if (users.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No users found</td></tr>';
        } else {
            users.forEach(u => {
                const joined = u.createdAt ? new Date(u.createdAt.seconds * 1000).toLocaleDateString() : 'N/A';
                
                tbody.innerHTML += `
                    <tr>
                        <td><strong>#${u.id.substring(0, 8).toUpperCase()}</strong></td>
                        <td>${u.firstName} ${u.lastName}</td>
                        <td>${u.email}</td>
                        <td>${u.phone}</td>
                        <td>${u.totalBookings || 0}</td>
                        <td><strong>₹${(u.totalSpent || 0).toLocaleString()}</strong></td>
                        <td>${joined}</td>
                    </tr>
                `;
            });
        }

    } catch (error) {
        console.error('Error loading users:', error);
        // Show error in table
        const tbody = document.getElementById('adminUsersTable');
        tbody.innerHTML = '<tr><td colspan="7" class="empty-state">Error loading users. Please refresh.</td></tr>';
    }
}

// ============================================
// ALERT SYSTEM
// ============================================
function showAlert(alertId, message) {
    const alert = document.getElementById(alertId);
    alert.textContent = message;
    alert.classList.add('show');
    
    setTimeout(() => {
        alert.classList.remove('show');
    }, 5000);
} 

// ============================================
// SET MINIMUM DATE
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    const dateInput = document.getElementById('deliveryDate');
    if (dateInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        dateInput.min = tomorrow.toISOString().split('T')[0];
    }
});