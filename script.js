// ===================================
// COMPLETE RAMADAN SCHEDULER WITH TEST EVENT
// ===================================

// Your PERSONAL Ramadan schedule - WITH TEST EVENT
const schedule = [
    // TEST EVENT - Change this time to 2 minutes from now!
    { time: "12:49", activity: "🔔 TEST - Notification Working!", category: "spiritual", notify: true },
    
    // Your real schedule
    { time: "04:30", activity: "🌅 Suhoor", category: "spiritual", notify: true },
    { time: "05:00", activity: "🕌 Fajr Prayer", category: "spiritual", notify: true },
    { time: "05:30", activity: "📖 Quran Tilawa", category: "spiritual", notify: true },
    { time: "06:30", activity: "📚 Study Session", category: "school", notify: true },
    { time: "08:00", activity: "🏫 School Starts", category: "school", notify: true },
    { time: "15:00", activity: "🏠 School Ends", category: "school", notify: true },
    { time: "16:00", activity: "💻 JavaScript/PHP Class", category: "coding", notify: true },
    { time: "18:00", activity: "🤲 Du'a Time", category: "spiritual", notify: true },
    { time: "18:48", activity: "🍽️ Iftar/Maghrib", category: "spiritual", notify: true },
    { time: "20:00", activity: "🕌 Taraweeh", category: "spiritual", notify: true },
    { time: "21:30", activity: "💻 Coding Practice", category: "coding", notify: true },
    { time: "23:00", activity: "📝 Repentance & Du'a", category: "spiritual", notify: true }
];

// ========== DISPLAY FUNCTIONS ==========

// Display schedule on page
function displaySchedule() {
    console.log("📋 Displaying schedule...");
    
    const container = document.getElementById('schedule');
    if (!container) {
        console.error("❌ Could not find #schedule div!");
        return;
    }
    
    container.innerHTML = '';
    
    schedule.forEach(event => {
        container.innerHTML += `
            <div class="event ${event.category}">
                <span class="time">${event.time}</span>
                <span class="activity">${event.activity}</span>
            </div>
        `;
    });
    
    console.log("✅ Schedule displayed!");
}

// Display current time
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    const timeElement = document.getElementById('currentTime');
    if (timeElement) {
        timeElement.innerHTML = `⏰ Current: ${timeString}`;
    }
}

// Find next event
function findNextEvent() {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();
    
    let nextEvent = null;
    let minDiff = Infinity;
    
    schedule.forEach(event => {
        const [hours, minutes] = event.time.split(':');
        const eventTime = parseInt(hours) * 60 + parseInt(minutes);
        let diff = eventTime - currentTime;
        
        if (diff > 0 && diff < minDiff) {
            minDiff = diff;
            nextEvent = event;
        }
    });
    
    const nextEventElement = document.getElementById('nextEvent');
    if (nextEventElement) {
        if (nextEvent) {
            const hours = Math.floor(minDiff / 60);
            const mins = minDiff % 60;
            nextEventElement.innerHTML = `⏳ Next: ${nextEvent.activity} in ${hours}h ${mins}m`;
            console.log(`⏭️ Next event: ${nextEvent.activity} at ${nextEvent.time}`);
        } else {
            nextEventElement.innerHTML = `🌙 Tomorrow's first event: ${schedule[0].activity}`;
        }
    }
}

// ========== NOTIFICATION FUNCTIONS ==========

// Check if it's time for any event
function checkSchedule() {
    const now = new Date();
    const currentTime = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}`;
    
    console.log(`🔍 Checking time: ${currentTime}`);
    
    schedule.forEach(event => {
        if (event.time === currentTime && event.notify) {
            console.log(`🎯 MATCH FOUND! Time for: ${event.activity}`);
            sendNotification(event.activity);
        }
    });
}

// Send notification
function sendNotification(activity) {
    if (Notification.permission === "granted") {
        const notification = new Notification("🌙 Ramadan Reminder", {
            body: `Time for: ${activity}`,
            icon: "https://via.placeholder.com/192",
            requireInteraction: true // Notification stays until clicked
        });
        
        // Play a sound (optional)
        const audio = new Audio('https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3');
        audio.play().catch(e => console.log("Audio play failed:", e));
        
        console.log(`🔔 Notification sent: ${activity}`);
    } else {
        console.log("⚠️ Notification permission not granted");
    }
}

// Request notification permission
function checkPermission() {
    if (!("Notification" in window)) {
        alert("This browser doesn't support notifications");
    } else if (Notification.permission !== "granted") {
        Notification.requestPermission().then(perm => {
            if (perm === "granted") {
                alert("✅ Notifications enabled! You'll be reminded of all events.");
                // Send test notification
                new Notification("✅ Success!", {
                    body: "Notifications are working!"
                });
            }
        });
    } else {
        alert("✅ Notifications already enabled!");
        new Notification("✅ Test", {
            body: "Notifications are working!"
        });
    }
}

// ========== SERVICE WORKER ==========

// Register Service Worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('sw.js').then(function(registration) {
            console.log('✅ ServiceWorker registered');
        }, function(err) {
            console.log('❌ ServiceWorker registration failed: ', err);
        });
    });
}

// ========== INITIALIZATION ==========

// This runs when page loads
window.onload = function() {
    console.log("🚀 App starting...");
    
    // Display the schedule
    displaySchedule();
    
    // Initial updates
    updateClock();
    findNextEvent();
    
    // Set up intervals
    setInterval(updateClock, 1000);        // Update clock every second
    setInterval(findNextEvent, 60000);     // Update next event every minute
    setInterval(checkSchedule, 60000);      // Check for events every minute
    
    // Check immediately on load
    setTimeout(checkSchedule, 5000);        // Check after 5 seconds
    
    console.log("✅ App ready! Waiting for events...");
};

// Also check when tab becomes active again
document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
        console.log("👋 Tab active again, checking schedule...");
        checkSchedule();
        findNextEvent();
    }
});