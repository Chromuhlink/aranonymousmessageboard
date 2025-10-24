// Initialize Firebase
let db;

function initFirebase() {
    try {
        firebase.initializeApp(window.firebaseConfig);
        db = firebase.firestore();
        console.log('Firebase initialized successfully');
        return true;
    } catch (error) {
        console.error('Firebase initialization error:', error);
        return false;
    }
}

// Initialize on load
initFirebase();

// Database Operations
const FirebaseOperations = {
    // Add a new message to Firestore
    async addMessage(messageText) {
        try {
            const docRef = await db.collection('messages').add({
                text: messageText,
                timestamp: firebase.firestore.FieldValue.serverTimestamp(),
                createdAt: new Date().toISOString()
            });
            console.log('Message added with ID:', docRef.id);
            return { success: true, id: docRef.id };
        } catch (error) {
            console.error('Error adding message:', error);
            return { success: false, error: error.message };
        }
    },

    // Listen for real-time message updates
    subscribeToMessages(callback) {
        return db.collection('messages')
            .orderBy('timestamp', 'desc')
            .limit(8)
            .onSnapshot((snapshot) => {
                const messages = [];
                snapshot.forEach((doc) => {
                    messages.push({
                        id: doc.id,
                        ...doc.data()
                    });
                });
                callback(messages);
            }, (error) => {
                console.error('Error subscribing to messages:', error);
            });
    },

    // Get messages once (no real-time updates)
    async getMessages() {
        try {
            const snapshot = await db.collection('messages')
                .orderBy('timestamp', 'desc')
                .limit(8)
                .get();
            
            const messages = [];
            snapshot.forEach((doc) => {
                messages.push({
                    id: doc.id,
                    ...doc.data()
                });
            });
            return { success: true, messages };
        } catch (error) {
            console.error('Error getting messages:', error);
            return { success: false, error: error.message, messages: [] };
        }
    },

    // Delete a message
    async deleteMessage(messageId) {
        try {
            await db.collection('messages').doc(messageId).delete();
            console.log('Message deleted:', messageId);
            return { success: true };
        } catch (error) {
            console.error('Error deleting message:', error);
            return { success: false, error: error.message };
        }
    }
};

// Export for use in other files
window.FirebaseOperations = FirebaseOperations;
