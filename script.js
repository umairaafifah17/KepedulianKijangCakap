// KeKiCak - Kelana Kijang Cakap
// Interactive Educational Game for Computational Thinking

class KeKiCakGame {
    constructor() {
        this.currentScene = 1;
        this.gameProgress = {
            level1: { completed: false, score: 0 },
            level2: { completed: false, score: 0 },
            level3: { completed: false, score: 0 },
            level4: { completed: false, score: 0 }
        };
        this.chatMessages = {
            scene8: [],
            level1: [],
            level2: [],
            level3: []
        };
        this.currentChatIndex = 0;
        this.dragDropGame = {
            correctAnswers: 0,
            totalAnswers: 4,
            selectedItems: []
        };
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadGameProgress();
        this.showScene(1);
    }

    setupEventListeners() {
        // Main navigation buttons
        document.getElementById('startBtn')?.addEventListener('click', () => this.nextScene());
        document.getElementById('nextBtn1')?.addEventListener('click', () => this.nextScene());
        document.getElementById('nextBtn2')?.addEventListener('click', () => this.nextScene());
        document.getElementById('nextBtn3')?.addEventListener('click', () => this.nextScene());
        document.getElementById('nextBtn4')?.addEventListener('click', () => this.nextScene());
        document.getElementById('finalBtn')?.addEventListener('click', () => this.nextScene());
        
        // Level selection
        document.getElementById('level1')?.addEventListener('click', () => this.startLevel(1));
        document.getElementById('backToIntroBtn')?.addEventListener('click', () => this.showScene(1));
        
        // Chat navigation
        document.getElementById('nextChildConversationBtn')?.addEventListener('click', () => this.nextChatMessage('scene8'));
        document.getElementById('backToLevelsBtn')?.addEventListener('click', () => this.showScene(7));
        
        // Level 1 specific
        document.getElementById('nextLevel1ConversationBtn')?.addEventListener('click', () => this.nextChatMessage('level1'));
        document.getElementById('backToLevelsFromLevel1Btn')?.addEventListener('click', () => this.showScene(7));
        document.getElementById('checkAnswerBtn')?.addEventListener('click', () => this.checkDragDropAnswer());
        document.getElementById('resetGameBtn')?.addEventListener('click', () => this.resetDragDropGame());
        
        // Level 2 specific
        document.getElementById('nextLevel2ConversationBtn')?.addEventListener('click', () => this.nextChatMessage('level2'));
        document.getElementById('backToLevelsFromLevel2Btn')?.addEventListener('click', () => this.showScene(7));
        
        // Level 3 specific
        document.getElementById('nextLevel3ConversationBtn')?.addEventListener('click', () => this.nextChatMessage('level3'));
        document.getElementById('backToLevelsFromLevel3Btn')?.addEventListener('click', () => this.showScene(7));
        
        // Drag and drop functionality
        this.setupDragAndDrop();
    }

    showScene(sceneNumber) {
        // Hide all scenes
        for (let i = 1; i <= 11; i++) {
            const scene = document.getElementById(`scene${i}`);
            if (scene) {
                scene.classList.add('hidden');
            }
        }
        
        // Show target scene
        const targetScene = document.getElementById(`scene${sceneNumber}`);
        if (targetScene) {
            targetScene.classList.remove('hidden');
            this.currentScene = sceneNumber;
            
            // Initialize scene-specific functionality
            this.initializeScene(sceneNumber);
        }
    }

    initializeScene(sceneNumber) {
        switch(sceneNumber) {
            case 7:
                this.updateLevelSelection();
                break;
            case 8:
                this.initializeChildConversation();
                break;
            case 9:
                this.initializeLevel1();
                break;
            case 10:
                this.initializeLevel2();
                break;
            case 11:
                this.initializeLevel3();
                break;
        }
    }

    nextScene() {
        if (this.currentScene < 7) {
            this.showScene(this.currentScene + 1);
        }
    }

    startLevel(levelNumber) {
        if (levelNumber === 1 || this.gameProgress[`level${levelNumber - 1}`].completed) {
            this.showScene(8); // Start with conversation
        }
    }

    updateLevelSelection() {
        // Update level unlock status
        for (let i = 1; i <= 4; i++) {
            const levelElement = document.getElementById(`level${i}`);
            const isUnlocked = i === 1 || this.gameProgress[`level${i - 1}`].completed;
            
            if (levelElement) {
                if (isUnlocked) {
                    levelElement.className = levelElement.className.replace('cursor-not-allowed', 'cursor-pointer');
                    levelElement.style.background = i === 1 ? 
                        'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)' :
                        'linear-gradient(135deg, #10b981 0%, #059669 100%)';
                    levelElement.querySelector('.level-status').textContent = '🔓';
                    levelElement.querySelector('.level-progress').textContent = this.gameProgress[`level${i}`].completed ? 'Selesai' : 'Mulai';
                } else {
                    levelElement.className = levelElement.className.replace('cursor-pointer', 'cursor-not-allowed');
                    levelElement.style.background = 'linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)';
                    levelElement.querySelector('.level-status').textContent = '🔒';
                    levelElement.querySelector('.level-progress').textContent = 'Terkunci';
                }
            }
        }
        
        // Update progress bar
        const completedLevels = Object.values(this.gameProgress).filter(level => level.completed).length;
        const progressBar = document.getElementById('progressBar');
        const progressText = document.getElementById('progressText');
        
        if (progressBar) {
            progressBar.style.width = `${(completedLevels / 4) * 100}%`;
        }
        if (progressText) {
            progressText.textContent = `${completedLevels}/4 Level Selesai`;
        }
    }

    initializeChildConversation() {
        this.chatMessages.scene8 = [
            {
                speaker: 'kijak',
                message: 'Halo! Senang bertemu denganmu! Aku Kijak, dan aku butuh bantuanmu untuk memulihkan keindahan Tanah Laut. Maukah kamu membantu?'
            },
            {
                speaker: 'anak',
                message: 'Halo Kijak! Aku senang bisa membantu! Ceritakan apa yang terjadi di Tanah Laut?'
            },
            {
                speaker: 'kijak',
                message: 'Alam di sini sedang bingung. Air terjun tidak mengalir dengan teratur, ombak di pantai kehilangan irama, dan jejak di bukit mulai hilang. Aku yakin dengan pikiran yang cakap, kita bisa memulihkannya!'
            },
            {
                speaker: 'anak',
                message: 'Wah, itu terdengar seperti tantangan yang menarik! Bagaimana cara kita memulainya?'
            },
            {
                speaker: 'kijak',
                message: 'Kita akan belajar berpikir seperti penjelajah sejati! Mari mulai dengan Air Terjun Bajuin. Di sana kita akan belajar memecah masalah besar menjadi bagian-bagian kecil yang lebih mudah diatasi. Siap?'
            }
        ];
        
        this.currentChatIndex = 0;
        this.displayChatMessage('scene8');
    }

    initializeLevel1() {
        this.chatMessages.level1 = [
            {
                speaker: 'kijak',
                message: 'Selamat datang di Air Terjun Bajuin! Lihatlah keindahannya... tapi ada masalah yang perlu kita selesaikan.'
            },
            {
                speaker: 'anang',
                message: 'Halo! Aku Anang, penjaga Air Terjun Bajuin. Banyak pengunjung yang mengeluh karena jalur menuju air terjun sulit dilewati dan tidak nyaman.'
            },
            {
                speaker: 'kijak',
                message: 'Masalah besar seperti ini bisa kita pecahkan dengan dekomposisi - memecah masalah besar menjadi bagian-bagian kecil yang lebih mudah diatasi!'
            },
            {
                speaker: 'anang',
                message: 'Wah, itu ide yang bagus! Bagaimana caranya?'
            },
            {
                speaker: 'kijak',
                message: 'Mari kita lihat pilihan-pilihan yang ada. Pilih 4 bagian yang paling tepat untuk memecahkan masalah jalur wisata ini!'
            }
        ];
        
        this.currentChatIndex = 0;
        this.displayChatMessage('level1');
    }

    initializeLevel2() {
        this.chatMessages.level2 = [
            {
                speaker: 'kijak',
                message: 'Selamat datang di Pantai Batakan Baru! Di sini kita akan belajar mengenali pola.'
            },
            {
                speaker: 'antung',
                message: 'Halo! Aku Antung, penjaga pantai. Ombak di sini biasanya mengikuti pola yang indah, tapi sekarang pola itu hilang.'
            },
            {
                speaker: 'kijak',
                message: 'Pengenalan pola adalah kemampuan untuk melihat kesamaan dan perbedaan dalam situasi. Mari kita cari pola yang hilang!'
            }
        ];
        
        this.currentChatIndex = 0;
        this.displayChatMessage('level2');
    }

    initializeLevel3() {
        this.chatMessages.level3 = [
            {
                speaker: 'kijak',
                message: 'Selamat datang di Bukit Rimpi! Di sini kita akan belajar abstraksi.'
            },
            {
                speaker: 'nanang',
                message: 'Halo! Aku Nanang, penjaga bukit. Jejak-jejak di sini biasanya menceritakan banyak hal, tapi sekarang maknanya hilang.'
            },
            {
                speaker: 'kijak',
                message: 'Abstraksi adalah kemampuan untuk menemukan makna penting dari detail-detail yang ada. Mari kita cari makna yang tersembunyi!'
            }
        ];
        
        this.currentChatIndex = 0;
        this.displayChatMessage('level3');
    }

    displayChatMessage(scene) {
        const messages = this.chatMessages[scene];
        if (!messages || this.currentChatIndex >= messages.length) {
            // End of conversation, show game or next scene
            this.endConversation(scene);
            return;
        }

        const message = messages[this.currentChatIndex];
        const chatContainer = document.getElementById(`${scene}ChatMessages`);
        
        if (chatContainer) {
            const messageElement = document.createElement('div');
            messageElement.className = `chat-message ${message.speaker}`;
            messageElement.innerHTML = `
                <div class="chat-header">
                    <span>${this.getCharacterName(message.speaker)}</span>
                </div>
                <div>${message.message}</div>
            `;
            
            chatContainer.appendChild(messageElement);
            chatContainer.scrollTop = chatContainer.scrollHeight;
        }
        
        this.currentChatIndex++;
    }

    nextChatMessage(scene) {
        this.displayChatMessage(scene);
    }

    endConversation(scene) {
        switch(scene) {
            case 'scene8':
                this.showScene(9); // Go to Level 1
                break;
            case 'level1':
                this.showDragDropGame();
                break;
            case 'level2':
                // Show pattern game (to be implemented)
                break;
            case 'level3':
                // Show abstraction game (to be implemented)
                break;
        }
    }

    showDragDropGame() {
        const gameArea = document.getElementById('dragDropGameArea');
        if (gameArea) {
            gameArea.classList.remove('hidden');
        }
    }

    setupDragAndDrop() {
        const dragItems = document.querySelectorAll('.drag-item');
        const dropZone = document.getElementById('dropZone');
        
        dragItems.forEach(item => {
            item.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', e.target.outerHTML);
                e.target.style.opacity = '0.5';
            });
            
            item.addEventListener('dragend', (e) => {
                e.target.style.opacity = '1';
            });
        });
        
        if (dropZone) {
            dropZone.addEventListener('dragover', (e) => {
                e.preventDefault();
                dropZone.style.backgroundColor = '#dbeafe';
            });
            
            dropZone.addEventListener('dragleave', (e) => {
                dropZone.style.backgroundColor = '#eff6ff';
            });
            
            dropZone.addEventListener('drop', (e) => {
                e.preventDefault();
                dropZone.style.backgroundColor = '#eff6ff';
                
                const data = e.dataTransfer.getData('text/plain');
                const tempDiv = document.createElement('div');
                tempDiv.innerHTML = data;
                const draggedItem = tempDiv.firstElementChild;
                
                // Check if item is already in drop zone
                const existingItems = dropZone.querySelectorAll('.drag-item');
                const isDuplicate = Array.from(existingItems).some(item => 
                    item.textContent.trim() === draggedItem.textContent.trim()
                );
                
                if (!isDuplicate && existingItems.length < 4) {
                    draggedItem.style.opacity = '1';
                    draggedItem.draggable = false;
                    dropZone.appendChild(draggedItem);
                    
                    // Remove placeholder if it exists
                    const placeholder = document.getElementById('dropPlaceholder');
                    if (placeholder) {
                        placeholder.style.display = 'none';
                    }
                    
                    // Enable check button when 4 items are selected
                    if (existingItems.length + 1 === 4) {
                        document.getElementById('checkAnswerBtn').disabled = false;
                    }
                }
            });
        }
    }

    checkDragDropAnswer() {
        const dropZone = document.getElementById('dropZone');
        const droppedItems = dropZone.querySelectorAll('.drag-item');
        let correctCount = 0;
        
        droppedItems.forEach(item => {
            const isCorrect = item.getAttribute('data-correct') === 'true';
            if (isCorrect) {
                correctCount++;
                item.style.borderColor = '#10b981';
                item.style.backgroundColor = '#d1fae5';
            } else {
                item.style.borderColor = '#ef4444';
                item.style.backgroundColor = '#fee2e2';
            }
        });
        
        this.showGameFeedback(correctCount, 4);
    }

    showGameFeedback(correct, total) {
        const feedbackDiv = document.getElementById('gameFeedback');
        const feedbackContent = document.getElementById('feedbackContent');
        
        if (feedbackDiv && feedbackContent) {
            feedbackDiv.classList.remove('hidden');
            
            if (correct === total) {
                feedbackContent.innerHTML = `
                    <div class="text-center">
                        <div class="text-6xl mb-4">🎉</div>
                        <h3 class="text-2xl font-bold text-green-600 mb-4">Luar Biasa!</h3>
                        <p class="text-lg text-gray-700 mb-4">
                            Kamu berhasil memecahkan masalah dengan dekomposisi! 
                            Semua bagian yang dipilih tepat untuk mengatasi masalah jalur wisata.
                        </p>
                        <p class="text-base text-gray-600">
                            <strong>Dekomposisi</strong> membantu kita memecah masalah besar menjadi bagian-bagian kecil yang lebih mudah diatasi. 
                            Dengan cara ini, kita bisa fokus pada satu hal pada satu waktu dan menyelesaikan masalah secara bertahap.
                        </p>
                        <button onclick="game.completeLevel(1)" class="mt-6 bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-full shadow-lg transform transition-all duration-300 hover:scale-105">
                            Lanjutkan ke Level 2! 🚀
                        </button>
                    </div>
                `;
            } else {
                feedbackContent.innerHTML = `
                    <div class="text-center">
                        <div class="text-6xl mb-4">🤔</div>
                        <h3 class="text-2xl font-bold text-orange-600 mb-4">Hampir Benar!</h3>
                        <p class="text-lg text-gray-700 mb-4">
                            Kamu mendapat ${correct} dari ${total} jawaban yang benar. 
                            Coba pikirkan lagi bagian-bagian mana yang benar-benar berkaitan dengan memperbaiki jalur wisata.
                        </p>
                        <p class="text-base text-gray-600">
                            <strong>Tips:</strong> Fokus pada hal-hal yang langsung berkaitan dengan masalah jalur yang sulit dilewati dan tidak nyaman.
                        </p>
                        <button onclick="game.resetDragDropGame()" class="mt-6 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold py-3 px-6 rounded-full shadow-lg transform transition-all duration-300 hover:scale-105">
                            Coba Lagi! 🔄
                        </button>
                    </div>
                `;
            }
        }
    }

    resetDragDropGame() {
        const dropZone = document.getElementById('dropZone');
        const placeholder = document.getElementById('dropPlaceholder');
        const checkBtn = document.getElementById('checkAnswerBtn');
        const feedbackDiv = document.getElementById('gameFeedback');
        
        if (dropZone) {
            dropZone.innerHTML = '';
            if (placeholder) {
                placeholder.style.display = 'block';
                dropZone.appendChild(placeholder);
            }
        }
        
        if (checkBtn) {
            checkBtn.disabled = true;
        }
        
        if (feedbackDiv) {
            feedbackDiv.classList.add('hidden');
        }
        
        // Reset drag items
        const dragItems = document.querySelectorAll('.drag-item');
        dragItems.forEach(item => {
            item.style.opacity = '1';
            item.style.borderColor = '';
            item.style.backgroundColor = '';
            item.draggable = true;
        });
    }

    completeLevel(levelNumber) {
        this.gameProgress[`level${levelNumber}`].completed = true;
        this.saveGameProgress();
        this.showScene(7); // Return to level selection
    }

    getCharacterName(speaker) {
        const names = {
            'kijak': 'Kijak',
            'anang': 'Anang',
            'antung': 'Antung',
            'anak': 'Anak',
            'nanang': 'Nanang'
        };
        return names[speaker] || speaker;
    }

    saveGameProgress() {
        localStorage.setItem('kekicak-progress', JSON.stringify(this.gameProgress));
    }

    loadGameProgress() {
        const saved = localStorage.getItem('kekicak-progress');
        if (saved) {
            this.gameProgress = { ...this.gameProgress, ...JSON.parse(saved) };
        }
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    window.game = new KeKiCakGame();
});

// Add some utility functions for better user experience
function addSparkleEffect(element) {
    element.classList.add('sparkle');
    setTimeout(() => {
        element.classList.remove('sparkle');
    }, 2000);
}

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        const activeElement = document.activeElement;
        if (activeElement && activeElement.tagName === 'BUTTON') {
            activeElement.click();
        }
    }
});

// Add touch support for mobile devices
if ('ontouchstart' in window) {
    document.addEventListener('touchstart', (e) => {
        // Add touch feedback
        if (e.target.classList.contains('drag-item') || e.target.classList.contains('choice-item')) {
            e.target.style.transform = 'scale(0.95)';
        }
    });
    
    document.addEventListener('touchend', (e) => {
        if (e.target.classList.contains('drag-item') || e.target.classList.contains('choice-item')) {
            e.target.style.transform = '';
        }
    });
}
