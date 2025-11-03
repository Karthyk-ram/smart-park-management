

function updateNavigation() {
    const userData = JSON.parse(localStorage.getItem('currentUser'));
    const navUl = document.querySelector('nav ul');
    if (navUl) {
        const loginLi = navUl.querySelector('li a[href="login.html"]');
        if (userData) {
            // User is logged in, change Login to Logout
            if (loginLi) {
                loginLi.textContent = 'Logout';
                loginLi.href = '#';
                loginLi.addEventListener('click', function(event) {
                    event.preventDefault();
                    localStorage.removeItem('currentUser');
                    window.location.reload();
                });
            }
        } else {
            // User is not logged in, ensure it's Login
            if (loginLi && loginLi.textContent === 'Logout') {
                loginLi.textContent = 'Login';
                loginLi.href = 'login.html';
                loginLi.removeEventListener('click', function() {});
            }
        }
    }
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('Page loaded: ' + window.location.pathname);

    // NOTE: Do not auto-clear login state when the login page loads.
    // Previously we removed `currentUser` here which prevented a logged-in
    // user from being redirected back to the home page. Leave the stored
    // session intact so the code below can redirect logged-in users to
    // `index.html` when they visit `login.html`.

    // Set up inactivity timer for auto-logout (10 minutes) - only if user is logged in
    let inactivityTimer;
    const userData = JSON.parse(localStorage.getItem('currentUser'));
    if (userData) {
        const resetTimer = function() {
            clearTimeout(inactivityTimer);
            inactivityTimer = setTimeout(function() {
                localStorage.removeItem('currentUser');
                window.location.href = 'login.html';
            }, 10 * 60 * 1000); // 10 minutes
        };

        // Reset timer on user activity
        ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'].forEach(function(event) {
            document.addEventListener(event, resetTimer, true);
        });

        // Start the timer
        resetTimer();
    }

    // Check if user is logged in and redirect if not on login/register pages
    const currentPage = window.location.pathname.split('/').pop();

    if (!userData && currentPage !== 'login.html' && currentPage !== 'register.html') {
        window.location.href = 'login.html';
        return;
    }

    // If user is logged in and on login page, redirect to home page
    if (userData && currentPage === 'login.html') {
        window.location.href = 'index.html';
        return;
    }

    // Update navigation based on login status
    updateNavigation();

    // Home page functionality
    const bookParkingBtn = document.getElementById('book-parking-btn');
    const sellRentBtn = document.getElementById('sell-rent-btn');
    if (bookParkingBtn) {
        bookParkingBtn.addEventListener('click', function() {
            window.location.href = 'book-parking.html';
        });
    }
    if (sellRentBtn) {
        sellRentBtn.addEventListener('click', function() {
            window.location.href = 'sell-rent-parking.html';
        });
    }



    // Book parking page functionality
    if (window.location.pathname.includes('book-parking.html')) {
        const bookParkingForm = document.getElementById('book-parking-form');
        if (bookParkingForm) {
            bookParkingForm.addEventListener('submit', function(event) {
                event.preventDefault();
                const location = document.getElementById('location').value;
                const date = document.getElementById('date').value;
                const time = document.getElementById('time').value;
                const duration = document.getElementById('duration').value;
                const vehicleType = document.getElementById('vehicle-type').value;

                // Simulate booking
                const status = document.getElementById('book-parking-status');
                status.textContent = `Booking confirmed for ${vehicleType} at ${location} on ${date} at ${time} for ${duration} hours.`;
                status.style.color = '#42b883';
            });
        }
    }

    // Sell/Rent parking page functionality
    if (window.location.pathname.includes('sell-rent-parking.html')) {
        const sellRentForm = document.getElementById('sell-rent-form');
        if (sellRentForm) {
            sellRentForm.addEventListener('submit', function(event) {
                event.preventDefault();
                const slotLocation = document.getElementById('slot-location').value;
                const slotSize = document.getElementById('slot-size').value;
                const availability = document.getElementById('availability').value;
                const price = document.getElementById('price').value;
                const type = document.getElementById('type').value;
                const description = document.getElementById('description').value;

                // Simulate listing
                const status = document.getElementById('sell-rent-status');
                status.textContent = `Slot listed for ${type} at ${slotLocation} (${slotSize}) for ₹${price}/hour.`;
                status.style.color = '#42b883';
            });
        }
    }

    // Login page functionality
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;

            // Simulate login
            const status = document.getElementById('login-status');
            if (username && password) {
                let userData = JSON.parse(localStorage.getItem('currentUser'));
                if (userData && userData.username === username) {
                    // Use registered data
                } else {
                    // Set dummy user data if no registered user matches
                    userData = {
                        username: username,
                        name: 'Logged In User',
                        email: 'user@example.com',
                        phone: '+91 9876543210',
                        bio: 'Logged in user bio.',
                        location: 'India',
                        joined: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long' })
                    };
                }
                localStorage.setItem('currentUser', JSON.stringify(userData));

                status.textContent = 'Login successful! Redirecting...';
                status.style.color = '#42b883';
                // Immediately navigate to the home page to ensure redirection works
                // Use replace so the login page isn't kept in history.
                window.location.replace('index.html');
            } else {
                status.textContent = 'Please enter username and password.';
                status.style.color = '#ff6b6b';
            }
        });
    }

    // Register page functionality
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const username = document.getElementById('reg-username').value;
            const email = document.getElementById('reg-email').value;
            const name = document.getElementById('reg-name').value;
            const phone = document.getElementById('reg-phone').value;
            const bio = document.getElementById('reg-bio').value;
            const location = document.getElementById('reg-location').value;
            const password = document.getElementById('reg-password').value;
            const confirmPassword = document.getElementById('confirm-password').value;

            const status = document.getElementById('register-status');
            if (password !== confirmPassword) {
                status.textContent = 'Passwords do not match.';
                status.style.color = '#ff6b6b';
            } else if (username && email && name && phone && location && password) {
                // Store user data in localStorage (simulated)
                const userData = {
                    username: username,
                    email: email,
                    name: name,
                    phone: phone,
                    bio: bio || 'No bio provided.',
                    location: location,
                    joined: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long' })
                };
                localStorage.setItem('currentUser', JSON.stringify(userData));

                status.textContent = 'Registration successful! Redirecting...';
                status.style.color = '#42b883';
                // Immediately send the user to the home page
                window.location.replace('index.html');
            } else {
                status.textContent = 'Please fill in all required fields.';
                status.style.color = '#ff6b6b';
            }
        });
    }

    // Profile page functionality
    if (window.location.pathname.includes('profile.html')) {
        const userData = JSON.parse(localStorage.getItem('currentUser'));

        document.getElementById('profile-name').textContent = userData.name;
        document.getElementById('profile-username').textContent = '@' + userData.username;
        document.getElementById('profile-bio').textContent = userData.bio;
        document.getElementById('profile-fullname').textContent = userData.name;
        document.getElementById('profile-username-display').textContent = '@' + userData.username;
        document.getElementById('profile-email').textContent = userData.email;
        document.getElementById('profile-phone').textContent = userData.phone;
        document.getElementById('profile-location').textContent = userData.location;
        document.getElementById('profile-bio-display').textContent = userData.bio;
        document.getElementById('member-since').textContent = userData.joined;

        // Tab functionality
        const reservationsTab = document.getElementById('reservations-tab');
        const infoTab = document.getElementById('info-tab');
        const reservationsContent = document.getElementById('reservations-content');
        const infoContent = document.getElementById('info-content');

        reservationsTab.addEventListener('click', function() {
            reservationsTab.classList.add('active');
            infoTab.classList.remove('active');
            reservationsContent.classList.add('active');
            infoContent.classList.remove('active');
        });

        infoTab.addEventListener('click', function() {
            infoTab.classList.add('active');
            reservationsTab.classList.remove('active');
            infoContent.classList.add('active');
            reservationsContent.classList.remove('active');
        });

        // Load sample reservations
        loadReservations();

        // Logout functionality
        document.getElementById('logout').addEventListener('click', function() {
            localStorage.removeItem('currentUser');
            window.location.href = 'login.html';
        });

        // Edit profile functionality
        const editProfileBtn = document.getElementById('edit-profile');
        const editModal = document.getElementById('edit-profile-modal');
        const closeModal = document.querySelector('.close');
        const editForm = document.getElementById('edit-profile-form');

        editProfileBtn.addEventListener('click', function() {
            // Populate form with current data
            document.getElementById('edit-name').value = userData.name;
            document.getElementById('edit-username').value = userData.username;
            document.getElementById('edit-email').value = userData.email;
            document.getElementById('edit-phone').value = userData.phone;
            document.getElementById('edit-bio').value = userData.bio;
            document.getElementById('edit-location').value = userData.location;
            editModal.style.display = 'block';
        });

        closeModal.addEventListener('click', function() {
            editModal.style.display = 'none';
        });

        window.addEventListener('click', function(event) {
            if (event.target === editModal) {
                editModal.style.display = 'none';
            }
        });

        editForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const updatedData = {
                ...userData,
                name: document.getElementById('edit-name').value.trim(),
                username: document.getElementById('edit-username').value.trim(),
                email: document.getElementById('edit-email').value.trim(),
                phone: document.getElementById('edit-phone').value.trim(),
                bio: document.getElementById('edit-bio').value.trim(),
                location: document.getElementById('edit-location').value.trim()
            };

            // Basic validation
            if (!updatedData.name || !updatedData.username || !updatedData.email || !updatedData.phone || !updatedData.location) {
                alert('Please fill in all required fields.');
                return;
            }

            // Save to localStorage
            localStorage.setItem('currentUser', JSON.stringify(updatedData));

            // Update displayed data
            document.getElementById('profile-name').textContent = updatedData.name;
            document.getElementById('profile-username').textContent = '@' + updatedData.username;
            document.getElementById('profile-bio').textContent = updatedData.bio;
            document.getElementById('profile-fullname').textContent = updatedData.name;
            document.getElementById('profile-username-display').textContent = '@' + updatedData.username;
            document.getElementById('profile-email').textContent = updatedData.email;
            document.getElementById('profile-phone').textContent = updatedData.phone;
            document.getElementById('profile-location').textContent = updatedData.location;
            document.getElementById('profile-bio-display').textContent = updatedData.bio;

            editModal.style.display = 'none';
            alert('Profile updated successfully!');
        });
    }
});

// Function to load sample reservations
function loadReservations() {
    const reservationsGrid = document.querySelector('.reservations-grid');
    if (reservationsGrid) {
        const sampleReservations = [
            {
                id: 1,
                location: 'Downtown Parking Lot',
                date: '2025-11-05',
                time: '10:00 AM',
                duration: '2 hours',
                status: 'confirmed'
            },
            {
                id: 2,
                location: 'Mall Parking',
                date: '2025-11-10',
                time: '2:00 PM',
                duration: '4 hours',
                status: 'completed'
            },
            {
                id: 3,
                location: 'Airport Parking',
                date: '2025-11-15',
                time: '8:00 AM',
                duration: '8 hours',
                status: 'confirmed'
            }
        ];

        reservationsGrid.innerHTML = '';
        sampleReservations.forEach(reservation => {
            const reservationCard = document.createElement('div');
            reservationCard.className = 'reservation-card';
            reservationCard.innerHTML = `
                <div class="reservation-header">
                    <strong>${reservation.location}</strong>
                    <span class="reservation-status ${reservation.status}">${reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}</span>
                </div>
                <div class="reservation-details">
                    <p><strong>Date:</strong> ${reservation.date}</p>
                    <p><strong>Time:</strong> ${reservation.time}</p>
                    <p><strong>Duration:</strong> ${reservation.duration}</p>
                </div>
            `;
            reservationsGrid.appendChild(reservationCard);
        });
    }
}
