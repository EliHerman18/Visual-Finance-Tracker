// ======== MASTER APP.JS (Handles all Pages) ========

document.addEventListener('DOMContentLoaded', () => {
    console.log("Global App Script Loaded");

    // -------------------------------------------------
    // PART 1: ROTATING NAVIGATION (Runs on Index/Home)
    // -------------------------------------------------
    const openBtn = document.getElementById('open');
    const closeBtn = document.getElementById('close');
    const container = document.querySelector('.container');
    const body = document.body;

    // Only run this if the buttons actually exist on this page
    if (openBtn && closeBtn && container) {
        console.log("Nav buttons found. initializing menu...");
        
        openBtn.addEventListener('click', () => {
            container.classList.add('show-nav');
            body.classList.add('show-nav-active'); 
            // Optional: Rotate the circle button
            const circle = document.querySelector('.circle');
            if(circle) circle.style.transform = "rotate(-70deg)";
        });

        closeBtn.addEventListener('click', () => {
            container.classList.remove('show-nav');
            body.classList.remove('show-nav-active');
            
            const circle = document.querySelector('.circle');
            if(circle) circle.style.transform = "rotate(0deg)";
        });
    }

    // -------------------------------------------------
    // PART 2: CONTACT FORM (Runs on Contact Page)
    // -------------------------------------------------
    const contactForm = document.getElementById('contact-form');

    // Only run this if the form exists AND 'db' is defined
    if (contactForm) {
        console.log("Contact form found. Initializing Firebase logic...");

        // Check if Firebase 'db' exists before using it
        if (typeof db === 'undefined') {
            console.error("ERROR: Firebase 'db' is missing! Make sure contact.html has the Firebase scripts.");
            return; // Stop here to prevent crash
        }

        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const name = contactForm.name.value;
            const email = contactForm['contact-email'].value;
            const subject = contactForm.subject.value;
            const message = contactForm.message.value;
            const newsletter = document.getElementById('newsletter').checked;

            console.log("Sending data...", { name, email, subject, message, newsletter});

            try {
                const docRef = await db.collection('contacts').add({
                    name: name,
                    email: email,
                    subject: subject,
                    message: message,
                    newsletter: newsletter,
                    timestamp: new Date()
                });
                console.log("Document written with ID: ", docRef.id);
                alert("Message sent successfully!");
                contactForm.reset();
            } catch (error) {
                console.error("Error adding document: ", error);
                alert("Error sending message.");
            }
        });
    }
    // -------------------------------------------------
    // PART 3: FAQ COLLAPSE (Runs on Contact Page)
    // -------------------------------------------------
    const toggles = document.querySelectorAll('.faq-toggle');

    if (toggles.length > 0) {
        console.log("FAQ section found. Initializing toggles...");
        
        toggles.forEach(toggle => {
            toggle.addEventListener('click', () => {
                // Toggle the 'active' class on the parent .faq div
                toggle.parentNode.classList.toggle('active');
            });
        });
    }

   // -------------------------------------------------
    // PART 4: BUTTON RIPPLE EFFECT (Project #20)
    // -------------------------------------------------
    const rippleButtons = document.querySelectorAll('.ripple');

    if (rippleButtons.length > 0) {
        console.log("Ripple buttons found. Initializing effect...");

        rippleButtons.forEach(button => {
            button.addEventListener('click', function (e) {
                
                // 1. CONFIGURATION: How long is your CSS animation?
                // (1500 = 1.5 seconds. Change this if you change your CSS)
                const animationDuration = 900; 

                // 2. IF THIS IS A LINK: Stop the browser from leaving immediately
                const isLink = this.tagName === 'A' && this.getAttribute('href');
                
                if (isLink) {
                    e.preventDefault(); // "Hold on, don't switch pages yet!"
                    console.log("Link click paused for animation...");
                }

                // 3. STANDARD RIPPLE MATH (The "Robust" Fix)
                // We use 'getBoundingClientRect' to get the button's exact screen position
                const rect = this.getBoundingClientRect();
                
                // e.clientX is the mouse position on the screen
                // rect.left is the button's position on the screen
                const xInside = e.clientX - rect.left;
                const yInside = e.clientY - rect.top;

                // 4. CREATE THE CIRCLE
                const circle = document.createElement('span');
                circle.classList.add('ripple-circle');
                circle.style.top = yInside + 'px';
                circle.style.left = xInside + 'px';
                this.appendChild(circle);

                // 5. REMOVE CIRCLE AFTER ANIMATION
                setTimeout(() => circle.remove(), animationDuration);

                // 6. NOW GO TO THE NEXT PAGE (Only if it was a link)
                if (isLink) {
                    const targetUrl = this.getAttribute('href');
                    
                    // If the link is just "#" (placeholder), don't go anywhere
                    if (targetUrl !== "#") {
                        setTimeout(() => {
                            window.location.href = targetUrl; // "Okay, now you can go."
                        }, animationDuration); 
                    }
                }
            });
        });
    }
    // -------------------------------------------------
    // PART 5: STICKY NAVIGATION (Project #25)
    // -------------------------------------------------
    const nav = document.querySelector('.header');

    // Only run this if the navbar exists on the page
    if (nav) {
        console.log("Sticky Nav initialized...");

        window.addEventListener('scroll', fixNav);

        function fixNav() {
            // If user scrolls down more than 150px, activate the sticky style
            if (window.scrollY > 150) {
                nav.classList.add('active');
            } else {
                nav.classList.remove('active');
            }
        }
    }


           // -------------------------------------------------
    // PART 6B: TEXT AUTO WRITE (Project #30)
    // -------------------------------------------------
    
    const textEl2 = document.getElementById('text-writer2');
    
    // CUSTOMIZE THIS TEXT: What you want the typewriter to type
    const text2 = 'VFT helps you reach your financial goals by turning \nyour saving habits into simple, beautiful charts.'; 
    
    let idx2 = 1; // Start index
    
    // CUSTOMIZE THIS SPEED: Typing speed in milliseconds (Lower = Faster)
    const speed2 = 75; 

    if (textEl2) { // Check if the element exists (only runs on index.html)
        
        function writeText2() {
            // Take a slice of the full text based on the current index
            textEl2.innerText = text2.slice(0, idx2);
            idx2++;

            // // If we reached the end, reset the index to start over
            // if (idx > text.length) {
            //     idx = 1; // Start typing again from the beginning
            // }
            
            // Wait for the defined 'speed' and call itself again
            setTimeout(writeText2, speed2);
        }
        
        // Start the function
         // -------------------------------------------------
    // PART 6: TEXT AUTO WRITE (Project #30)
    // -------------------------------------------------
    
    const textEl = document.getElementById('text-writer');
    
    // CUSTOMIZE THIS TEXT: What you want the typewriter to type
    const text = 'Stop Guessing. \nStart Visualizing.'; 
    
    let idx = 1; // Start index
    
    // CUSTOMIZE THIS SPEED: Typing speed in milliseconds (Lower = Faster)
    const speed = 75; 

    if (textEl) { // Check if the element exists (only runs on index.html)
        
        function writeText() {
            // Take a slice of the full text based on the current index
            textEl.innerText = text.slice(0, idx);
            idx++;
            
            
            // If we reached the end, reset the index to start over
            if (idx > text.length) {
                writeText2(); // Start typing the second set
            }
            
            // Wait for the defined 'speed' and call itself again
            setTimeout(writeText, speed);
        }
        
        // Start the function
        writeText();
        console.log("Text Auto Write Initialized.");
    }
        console.log("Text Auto2 Write Initialized.");
    }

   // -------------------------------------------------
    // PART 7: TESTIMONIAL BOX SWITCHER (Project #47)
    // -------------------------------------------------
    
    const testimonials = [
        {
            name: 'Sarah K.',
            role: 'Freelance Designer',
            text: "This tracker made my abstract saving goals feel tangible. Seeing the progress bar fill up motivated me more than any spreadsheet. Highly recommend for goal-setting!",
            photo: 'https://randomuser.me/api/portraits/women/68.jpg',
        },
        {
            name: 'Mark T.',
            role: 'Software Engineer',
            text: 'I love the simplicity. It does exactly what I need without overwhelming features. The visual aspect is a game-changer for staying on budget.',
            photo: 'https://randomuser.me/api/portraits/men/29.jpg',
        },
        {
            name: 'Jessica L.',
            role: 'Small Business Owner',
            text: "I finally paid off my business loan early, thanks to the way VFT helped me break down a massive goal into achievable milestones. So easy to use!",
            photo: 'https://randomuser.me/api/portraits/women/40.jpg',
        },
    ];

    const testimonialEl = document.getElementById('testimonial');
    const userImage = document.getElementById('user-image');
    const userName = document.getElementById('user-name');
    const userRole = document.getElementById('user-role');
    const progressBar = document.querySelector('.progress-bar');

    let idx = 0; // Start with the first testimonial

    if (testimonialEl) { // Check if the elements exist
        console.log("Testimonial Switcher Initialized...");
        
        function updateTestimonial() {
            const { name, role, text, photo } = testimonials[idx];

            // Update the DOM with the new data
            testimonialEl.innerHTML = text;
            userName.innerHTML = name;
            userRole.innerHTML = role;
            userImage.src = photo;

            // Reset the progress bar animation
            progressBar.style.animation = 'none';
            void progressBar.offsetWidth; // Force reflow/restart animation
            progressBar.style.animation = `grow 10s linear infinite`; 

            // Increment index and loop back to 0 if we reach the end
            idx++;

            if (idx > testimonials.length - 1) {
                idx = 0;
            }
        }

        // Start the initial load
        updateTestimonial();

        // Use setInterval to automatically switch every 5 seconds (5000ms)
        setInterval(updateTestimonial, 10000); 
    }

    // -------------------------------------------------
    // PART 8: INCREMENT COUNTER (With Commas)
    // -------------------------------------------------
    
    const counters = document.querySelectorAll('.counter');

    if (counters.length > 0) {
        console.log("Increment Counters waiting for scroll...");

        const observerOptions = {
            threshold: 0.5 
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    
                    counter.innerText = '0';

                    const updateCounter = () => {
                        const target = +counter.getAttribute('data-target');
                        
                        // 1. READ: Remove commas so we can do math
                        // (We replace ',' with nothing '')
                        const c = +counter.innerText.replace(/,/g, '');

                        const increment = target / 200; 

                        if (c < target) {
                            // 2. WRITE: Calculate, then add commas back with .toLocaleString()
                            const nextNumber = Math.ceil(c + increment);
                            counter.innerText = nextNumber.toLocaleString();
                            
                            setTimeout(updateCounter, 10);
                        } else {
                            // Finish exactly on target (with commas)
                            counter.innerText = target.toLocaleString();
                        }
                    };

                    updateCounter();
                    observer.unobserve(counter);
                }
            });
        }, observerOptions);

        counters.forEach(counter => {
            observer.observe(counter);
        });
    }
 
    // -------------------------------------------------
    // PART 9: SCROLL ANIMATION (Project #6)
    // -------------------------------------------------
    
    const boxes = document.querySelectorAll('.scroll-card');

    if (boxes.length > 0) {
        console.log("Scroll Animation Initialized...");

        window.addEventListener('scroll', checkBoxes);

        function checkBoxes() {
            // Trigger the animation when the box is 80% down the screen
            const triggerBottom = window.innerHeight / 5 * 4;

            boxes.forEach(box => {
                // Get the top position of the box relative to the viewport
                const boxTop = box.getBoundingClientRect().top;

                if(boxTop < triggerBottom) {
                    box.classList.add('show');
                } else {
                    box.classList.remove('show');
                }
            });
        }
        
        // Run it once on load to show boxes already on screen
        checkBoxes();
    }

    // -------------------------------------------------
    // PART 10: AUTHENTICATION (Login/Signup/Logout)
    // -------------------------------------------------
    
    // 1. Define Auth Elements
    const loginForm = document.getElementById('login-form');
    const signupBtn = document.getElementById('btn-signup');
    const loginMsg = document.getElementById('login-message');
    
    // This variable 'auth' comes from the HTML script tag
    // If we are on a page with auth script, listen for status changes
    if (typeof auth !== 'undefined') {

        // --- A. Handle Login Form Submit ---
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = document.getElementById('login-email').value;
                const password = document.getElementById('login-password').value;

                auth.signInWithEmailAndPassword(email, password)
                    .then((userCredential) => {
                        // Success!
                        window.location.href = "dashboard.html"; // Redirect to dashboard
                    })
                    .catch((error) => {
                        loginMsg.innerText = "Error: " + error.message;
                    });
            });
        }

        // --- B. Handle "Create Account" Button ---
        if (signupBtn) {
            signupBtn.addEventListener('click', (e) => {
                const email = document.getElementById('login-email').value;
                const password = document.getElementById('login-password').value;

                if(password.length < 6) {
                    loginMsg.innerText = "Password must be at least 6 characters.";
                    return;
                }

                auth.createUserWithEmailAndPassword(email, password)
                    .then((userCredential) => {
                        alert("Account created! Logging you in...");
                        window.location.href = "dashboard.html";
                    })
                    .catch((error) => {
                        loginMsg.innerText = "Error: " + error.message;
                    });
            });
        }

        // --- C. Protect the Dashboard (Redirect if not logged in) ---
        // We check the URL to see if we are on the dashboard page
        if (window.location.pathname.includes('dashboard.html')) {
            auth.onAuthStateChanged((user) => {
                if (user) {
                    console.log("User is logged in:", user.email);
                } else {
                    console.log("No user! Redirecting to login...");
                    window.location.href = "login.html"; // Kick them out!
                }
            });
        }

        // --- C. Protect the Dashboard & Load User Data ---
        if (window.location.pathname.includes('dashboard.html')) {
            auth.onAuthStateChanged((user) => {
                if (user) {
                    console.log("User is logged in:", user.email);
                    
                    // 1. Show their email on the screen
                    const emailDisplay = document.getElementById('user-display-email');
                    if (emailDisplay) {
                        // Show everything before the '@' sign
                        emailDisplay.innerText = user.email.split('@')[0]; 
                    }
                    loadTransactions(user.uid);

                    // 2. LOAD THEIR SPECIFIC DATA
                    // We pass the user's unique ID (uid) to our data loading functions
                    loadPersonalGoals(user.uid);
                    
                } else {
                    console.log("No user! Redirecting...");
                    window.location.href = "login.html";
                }
            });
        }
        
        // --- D. Logout Logic (Add a logout button to dashboard later) ---
        const logoutBtn = document.getElementById('logout-btn');
        if(logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                auth.signOut().then(() => {
                    window.location.href = "index.html";
                });
            });
        }
    }

    // -------------------------------------------------
    // PART 11: LOAD USER DATA (The "Backend" Logic)
    // -------------------------------------------------

    function loadPersonalGoals(userId) {
        console.log("Loading data for user:", userId);

        // EXAMPLE: Fetching 'goals' collection where owner_id matches the logged in user
        db.collection('goals')
            .where('owner_id', '==', userId) // <--- THIS IS THE KEY!
            .get()
            .then((snapshot) => {
                if(snapshot.empty) {
                    console.log("No goals found for this user.");
                    return;
                }

                // If we found data, print it or update the table
                snapshot.docs.forEach(doc => {
                    const data = doc.data();
                    console.log("Found Goal:", data);
                    
                    // HERE is where you would update your HTML Table with this data
                    
                });
            })
            .catch((error) => {
                console.error("Error getting data:", error);
            });
    }

    



    // -------------------------------------------------
    // PART 12: SMART TRANSACTION FORM (Add & Edit)
    // -------------------------------------------------
    let editingId = null; // If null, we are Adding. If has ID, we are Editing.


    
    const transAddBtn = document.getElementById('add-transaction-btn');
    const transModal = document.getElementById('transaction-modal');
    const transCloseBtn = document.getElementById('close-modal');
    const transForm = document.getElementById('transaction-form');
    const transDeleteBtn = document.getElementById('btn-delete-trans'); // new

    // 1. OPEN MODAL (Reset for "New Mode")
    if (transAddBtn) {
        transAddBtn.addEventListener('click', () => {
            transForm.reset();      // Clear old text
            editingId = null;       // "We are creating new"
            if(transDeleteBtn) transDeleteBtn.style.display = 'none';
            transModal.classList.add('open');
        });
    }

    // 2. CLOSE MODAL
    if (transCloseBtn) {
        transCloseBtn.addEventListener('click', () => {
            transModal.classList.remove('open');
        });
    }

    // 3. HANDLE SAVE (Decides whether to ADD or UPDATE)
    if (transForm) {
        transForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const user = auth.currentUser;
            if (!user) return;

            // Get values from the form
            const desc = document.getElementById('trans-desc').value;
            const amount = parseFloat(document.getElementById('trans-amount').value);
            const saved = parseFloat(document.getElementById('trans-saved').value) || 0; // Default to 0 if empty
            const date = document.getElementById('trans-date').value;

            // --- THE LOGIC SWITCH ---
            if (editingId) {
                // OPTION A: UPDATE EXISTING
                db.collection('transactions').doc(editingId).update({
                    description: desc,
                    amount: amount,
                    saved_amount: saved,
                    date: date
                }).then(() => {
                    alert("Transaction Updated!");
                    finalizeAction();
                });
            } else {
                // OPTION B: CREATE NEW
                db.collection('transactions').add({
                    owner_id: user.uid,
                    description: desc,
                    amount: amount,
                    saved_amount: saved,
                    date: date,
                    timestamp: new Date()
                }).then(() => {
                    alert("Transaction Added!");
                    finalizeAction();
                });
            }
            
            // Helper to clean up after save
            function finalizeAction() {
                transModal.classList.remove('open');
                transForm.reset();
                loadTransactions(user.uid); // Reload table
            }
        });
    }

    // --- NEW: Handle Delete Button Click ---  new
    if (transDeleteBtn) {
        transDeleteBtn.addEventListener('click', () => {
            if (!editingId) return; // Safety check

            if (confirm("Are you sure you want to delete this transaction permanently?")) {
                // Delete from Firebase
                db.collection('transactions').doc(editingId).delete()
                    .then(() => {
                        alert("Transaction Deleted.");
                        // Close modal and refresh
                        transModal.classList.remove('open');
                        const user = auth.currentUser;
                        if(user) loadTransactions(user.uid);
                    })
                    .catch((error) => {
                        console.error("Error deleting: ", error);
                    });
            }
        });
    }

    // -------------------------------------------------
    // PART 13: LOAD TRANSACTIONS (With Edit Buttons)
    // -------------------------------------------------
    function loadTransactions(userId) {
        const tableBody = document.getElementById('transaction-table-body');
        if (!tableBody) return;

        tableBody.innerHTML = "";

        db.collection('transactions')
            .where('owner_id', '==', userId)
            .orderBy('date', 'desc')
            .get()
            .then((snapshot) => {
                if (snapshot.empty) {
                    tableBody.innerHTML = "<tr><td colspan='6'>No transactions yet.</td></tr>";
                    return;
                }

                snapshot.forEach((doc) => {
                    const data = doc.data();
                    const id = doc.id;
                    
                    const saved = data.saved_amount || 0;
                    const total = data.amount;
                    
                    // --- NEW MATH: Calculate Percentage ---
                    // If total is 0, percent is 0 (to avoid error). Otherwise, calculate it.
                    let percent = (total > 0) ? Math.round((saved / total) * 100) : 0;
                    
                    // Cap it at 100% so it doesn't look weird if you save extra
                    if (percent > 100) percent = 100;

                    // Logic for "Finished"
                    const isFinished = saved >= total;

                    // Buttons
                    let actionButtons = `
                        <button class="button" style="padding: 5px 10px; font-size: 0.8rem;" 
                            onclick="openEditModal('${id}', '${data.description}', ${data.amount}, ${saved}, '${data.date}')">
                            Edit
                        </button>
                    `;
                    if (isFinished) {
                        actionButtons += `
                            <button class="button btn-finished" onclick="finishTransaction('${id}')">
                                Finished!
                            </button>
                        `;
                    }

                    // Render the row with the new % Column
                    const row = `
                        <tr>
                            <td>${data.date}</td>
                            <td>${data.description}</td>
                            <td class="amount">$${total.toFixed(2)}</td>

                            <td class="amount" style="color: ${isFinished ? 'green' : 'black'};">
                                $${saved.toFixed(2)}
                            </td>
                            <td style="font-weight: bold; color: ${percent >= 100 ? 'green' : '#666'};">
                                ${percent}%
                            </td>
                            <td style="display: flex; gap: 5px;">
                                ${actionButtons}
                            </td>
                        </tr>
                    `;
                    tableBody.innerHTML += row;
                });
            });
    }



    // --- NEW HELPER FUNCTION: Called when you click "Edit" on a row ---
    window.openEditModal = function(id, desc, amount, saved, date) {
        // 1. Set the global variable so the form knows we are editing
        editingId = id;

        // 2. Fill the form with the existing data
        document.getElementById('trans-desc').value = desc;
        document.getElementById('trans-amount').value = amount;
        document.getElementById('trans-saved').value = saved;
        document.getElementById('trans-date').value = date;
        
        if(transDeleteBtn) transDeleteBtn.style.display = 'block';
        // 3. Open the modal
        document.getElementById('transaction-modal').classList.add('open');
    };
    
    // --- NEW HELPER: Deletes a transaction ---
    window.finishTransaction = function(id) {
        // 1. Confirm with the user first
        if (confirm("Congratulations on finishing this goal! \n\nDo you want to remove it from the list?")) {
            
            // 2. Delete from Firebase
            db.collection('transactions').doc(id).delete()
                .then(() => {
                    console.log("Document deleted!");
                    // 3. Refresh the table
                    const user = auth.currentUser;
                    if (user) loadTransactions(user.uid);
                })
                .catch((error) => {
                    console.error("Error removing document: ", error);
                });
        }
    };

    

});
