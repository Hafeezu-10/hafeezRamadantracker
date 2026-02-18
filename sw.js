// This is the service worker - it runs in background
const CACHE_NAME = 'ramadan-app-v1';

// Files to save for offline use
const urlsToCache = [
    '/',
    '/index.html',
    '/style.css',
    '/script.js',
    '/manifest.json'
];

// Install the service worker
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(urlsToCache))
    );
});

// Handle notifications when clicked
self.addEventListener('notificationclick', event => {
    event.notification.close();
    event.waitUntil(
        clients.openWindow('/')
    );
});

// Show notifications even when app is closed
self.addEventListener('push', event => {
    // This will work with the main script's notifications
});