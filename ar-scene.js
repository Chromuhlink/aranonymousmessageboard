// AR Scene Management
const ARScene = {
    initialized: false,
    messagesVisible: true,
    currentMessages: [],
    textContainer: null,
    marker: null,
    sculpture: null,

    // Text positioning configuration
    textLayout: 'circular', // Options: 'circular', 'spiral', 'rising', 'surface'
    
    init() {
        console.log('Initializing AR Scene...');
        
        // Wait for A-Frame to be ready
        document.querySelector('a-scene').addEventListener('loaded', () => {
            this.textContainer = document.getElementById('text-container');
            this.marker = document.getElementById('main-marker');
            this.sculpture = document.getElementById('sculpture');
            
            // Hide loading screen
            setTimeout(() => {
                const loadingScreen = document.getElementById('loading-screen');
                loadingScreen.classList.add('hidden');
            }, 1000);

            // Subscribe to message updates
            window.FirebaseOperations.subscribeToMessages((messages) => {
                this.updateMessages(messages);
            });

            // Marker detection events
            this.marker.addEventListener('markerFound', () => {
                console.log('Marker detected!');
            });

            this.marker.addEventListener('markerLost', () => {
                console.log('Marker lost');
            });

            this.initialized = true;
            console.log('AR Scene initialized successfully');
        });
    },

    // Update messages in the scene
    updateMessages(messages) {
        console.log('Updating messages:', messages.length);
        this.currentMessages = messages;
        this.renderMessages();
        
        // Update message count in UI
        const countElement = document.getElementById('message-count');
        if (countElement) {
            countElement.textContent = `Messages: ${messages.length}`;
        }
    },

    // Render messages based on selected layout
    renderMessages() {
        if (!this.textContainer) return;

        // Clear existing text entities
        while (this.textContainer.firstChild) {
            this.textContainer.removeChild(this.textContainer.firstChild);
        }

        if (!this.messagesVisible) return;

        // Render based on layout type
        switch (this.textLayout) {
            case 'circular':
                this.renderCircularLayout();
                break;
            case 'spiral':
                this.renderSpiralLayout();
                break;
            case 'rising':
                this.renderRisingLayout();
                break;
            case 'surface':
                this.renderSurfaceLayout();
                break;
            default:
                this.renderCircularLayout();
        }
    },

    // Circular orbit layout around sculpture
    renderCircularLayout() {
        const radius = 1.5; // Distance from center
        const angleStep = (2 * Math.PI) / Math.max(this.currentMessages.length, 1);

        this.currentMessages.forEach((message, index) => {
            const angle = index * angleStep;
            const x = Math.cos(angle) * radius;
            const z = Math.sin(angle) * radius;
            const y = 0.5; // Height above marker

            this.createTextEntity(message.text, x, y, z, angle);
        });
    },

    // Spiral layout wrapping around sculpture
    renderSpiralLayout() {
        const baseRadius = 1;
        const heightStep = 0.3;
        const angleStep = Math.PI / 2; // 90 degrees per message

        this.currentMessages.forEach((message, index) => {
            const radius = baseRadius + (index * 0.1);
            const angle = index * angleStep;
            const x = Math.cos(angle) * radius;
            const z = Math.sin(angle) * radius;
            const y = 0.2 + (index * heightStep);

            this.createTextEntity(message.text, x, y, z, angle);
        });
    },

    // Rising stream layout (messages float upward)
    renderRisingLayout() {
        const heightStep = 0.4;
        const maxMessages = Math.min(this.currentMessages.length, 6);

        this.currentMessages.slice(0, maxMessages).forEach((message, index) => {
            const y = 0.2 + (index * heightStep);
            this.createTextEntity(message.text, 0, y, -1.2, 0);
        });
    },

    // Surface attachment layout (attached to sculpture points)
    renderSurfaceLayout() {
        const attachPoints = [
            { x: 0.5, y: 0.5, z: 0 },
            { x: -0.5, y: 0.5, z: 0 },
            { x: 0, y: 0.8, z: 0.5 },
            { x: 0, y: 0.3, z: -0.5 },
            { x: 0.4, y: 0.2, z: 0.4 },
            { x: -0.4, y: 0.2, z: 0.4 },
            { x: 0.3, y: 0.6, z: -0.3 },
            { x: -0.3, y: 0.6, z: -0.3 }
        ];

        this.currentMessages.forEach((message, index) => {
            const point = attachPoints[index % attachPoints.length];
            this.createTextEntity(message.text, point.x, point.y, point.z, 0);
        });
    },

    // Create a text entity in the scene
    createTextEntity(text, x, y, z, rotation) {
        const textEntity = document.createElement('a-text');
        
        // Truncate long messages
        const displayText = text.length > 50 ? text.substring(0, 47) + '...' : text;
        
        textEntity.setAttribute('value', displayText);
        textEntity.setAttribute('position', `${x} ${y} ${z}`);
        textEntity.setAttribute('rotation', `0 ${rotation * (180 / Math.PI)} 0`);
        textEntity.setAttribute('align', 'center');
        textEntity.setAttribute('color', '#FFFFFF');
        textEntity.setAttribute('width', '1.5');
        textEntity.setAttribute('font', 'roboto');
        textEntity.setAttribute('shader', 'msdf');
        textEntity.setAttribute('side', 'double');
        
        // Add background panel
        const panel = document.createElement('a-plane');
        panel.setAttribute('width', '1.6');
        panel.setAttribute('height', '0.3');
        panel.setAttribute('color', '#000000');
        panel.setAttribute('opacity', '0.7');
        panel.setAttribute('position', '0 0 -0.01');
        
        textEntity.appendChild(panel);
        this.textContainer.appendChild(textEntity);
    },

    // Toggle message visibility
    toggleMessages() {
        this.messagesVisible = !this.messagesVisible;
        this.renderMessages();
        return this.messagesVisible;
    },

    // Change text layout
    changeLayout(layoutType) {
        if (['circular', 'spiral', 'rising', 'surface'].includes(layoutType)) {
            this.textLayout = layoutType;
            this.renderMessages();
        }
    }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => ARScene.init());
} else {
    ARScene.init();
}

// Export for use in other files
window.ARScene = ARScene;
