// 🎵 Hybrid Sound System - Custom URLs + Web Audio API Fallback

class HybridSoundManager {
  private isEnabled: boolean = true;
  private audioContext: AudioContext | null = null;
  private hoverSound: HTMLAudioElement | null = null;
  private clickSound: HTMLAudioElement | null = null;
  private backgroundMusic: HTMLAudioElement | null = null;
  
  // Custom sound URLs from Dropbox - YOUR CUSTOM SOUNDS!
  private customSounds = {
    hover: 'https://www.dropbox.com/scl/fi/656e3g6wpvc6b94wd2fjq/hover.wav?rlkey=3jl7bw9ov3sqzrrv4x7essczk&st=ad0n5m4e&dl=1',
    click: 'https://www.dropbox.com/scl/fi/86kfadkqu3uytuveo5z9r/click.wav?rlkey=c1rfoit5ptr0h2z6qhxl63fr9&st=i4w7vruj&dl=1',
    background: 'https://www.dropbox.com/scl/fi/7j27h76pxaopvp5vg18qz/background-space.mp3?rlkey=26tozw1zgimywtzz37ap1y74l&st=7ym1cws3&dl=1'
  };

  // Status tracking
  private customSoundsLoaded = {
    hover: false,
    click: false,
    background: false
  };

  constructor() {
    console.log('🎵 Initializing HYBRID sound system - INSTANT FALLBACK + BACKGROUND LOADING...');
    this.initializeAudioContext();
    
    // Load custom sounds IMMEDIATELY - especially background music!
    console.log('🔊 Loading custom sounds from Dropbox (IMMEDIATE - no delay)...');
    this.loadCustomSoundsInBackground();
  }

  async loadSingleCustomSound(url: string, volume: number): Promise<HTMLAudioElement | null> {
    console.log(`🔄 Attempting to load: ${url.substring(0, 80)}...`);
    
    return new Promise((resolve) => {
      const audio = new Audio();
      audio.volume = volume;
      audio.preload = 'metadata';
      // Remove crossOrigin for Dropbox - might cause CORS issues
      // audio.crossOrigin = 'anonymous';
      
      const timeout = setTimeout(() => {
        console.warn('⏰ Custom sound loading timeout after 10s');
        console.warn('📋 Failed URL:', url);
        resolve(null);
      }, 10000);

      audio.addEventListener('canplaythrough', () => {
        clearTimeout(timeout);
        console.log('✅ Sound loaded successfully:', url.split('/').pop());
        resolve(audio);
      }, { once: true });

      audio.addEventListener('loadeddata', () => {
        console.log('📊 Sound data loaded:', url.split('/').pop());
      }, { once: true });

      audio.addEventListener('error', (e) => {
        clearTimeout(timeout);
        console.error('❌ DETAILED SOUND ERROR:');
        console.error('  URL:', url);
        console.error('  Error event:', e);
        console.error('  Error type:', e.type);
        console.error('  Audio error code:', audio.error?.code);
        console.error('  Audio error message:', audio.error?.message);
        console.error('  Network state:', audio.networkState);
        console.error('  Ready state:', audio.readyState);
        
        // Try to provide helpful debugging info
        if (audio.error) {
          const errorCodes = {
            1: 'MEDIA_ERR_ABORTED - Download aborted',
            2: 'MEDIA_ERR_NETWORK - Network error', 
            3: 'MEDIA_ERR_DECODE - Decode error',
            4: 'MEDIA_ERR_SRC_NOT_SUPPORTED - Source not supported'
          };
          console.error('  Decoded error:', errorCodes[audio.error.code as keyof typeof errorCodes] || 'Unknown error');
        }
        
        resolve(null);
      }, { once: true });

      // Test URL accessibility first
      this.testUrlAccessibility(url).then((accessible) => {
        if (!accessible) {
          console.warn('⚠️ URL may not be accessible:', url);
        }
        audio.src = url;
      });
    });
  }

  private async testUrlAccessibility(url: string): Promise<boolean> {
    try {
      const response = await fetch(url, { 
        method: 'HEAD', 
        mode: 'no-cors' // Avoid CORS for testing
      });
      return true; // If we get here, URL is accessible
    } catch (error) {
      console.warn('🌐 URL accessibility test failed (may still work):', error);
      return false; // But this doesn't mean it won't work for audio
    }
  }

  private async loadCustomSoundsInBackground() {
    console.log('🎧 Background loading YOUR custom Dropbox sounds...');
    
    // Load hover sound
    if (this.customSounds.hover) {
      try {
        console.log('🔄 Loading custom hover.wav from Dropbox...');
        const audio = await this.loadSingleCustomSound(this.customSounds.hover, 0.6);
        if (audio) {
          this.hoverSound = audio;
          this.customSoundsLoaded.hover = true;
          console.log('✅ 🎵 YOUR CUSTOM HOVER SOUND LOADED! Next hover will use your sound.');
        }
      } catch (error) {
        console.warn('❌ Custom hover sound failed:', error);
      }
    }

    // Load click sound
    if (this.customSounds.click) {
      try {
        console.log('🔄 Loading custom click.wav from Dropbox...');
        const audio = await this.loadSingleCustomSound(this.customSounds.click, 0.7);
        if (audio) {
          this.clickSound = audio;
          this.customSoundsLoaded.click = true;
          console.log('✅ 🎵 YOUR CUSTOM CLICK SOUND LOADED! Next click will use your sound.');
        }
      } catch (error) {
        console.warn('❌ Custom click sound failed:', error);
      }
    }

    // Load background music
    if (this.customSounds.background) {
      try {
        console.log('🔄 Loading custom background-space.mp3 from Dropbox...');
        const audio = await this.loadSingleCustomSound(this.customSounds.background, 0.6);
        if (audio) {
          audio.loop = true;
          this.backgroundMusic = audio;
          this.customSoundsLoaded.background = true;
          console.log('✅ 🎵 YOUR CUSTOM BACKGROUND MUSIC LOADED! Space vibes ready!');
        }
      } catch (error) {
        console.warn('❌ Custom background music failed:', error);
      }
    }

    // Report final status
    const loadedCount = Object.values(this.customSoundsLoaded).filter(Boolean).length;
    console.log(`🎵 CUSTOM SOUND LOADING COMPLETE: ${loadedCount}/3 sounds loaded`);
    if (loadedCount === 3) {
      console.log('🚀 ALL YOUR CUSTOM SOUNDS ARE READY! The app now has your personal audio experience!');
    }
  }

  private initializeAudioContext() {
    try {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      console.log('✅ Audio context created successfully');
    } catch (error) {
      console.error('❌ Audio context creation failed:', error);
    }
  }

  private async tryLoadAudio(urls: string[], type: 'hover' | 'click'): Promise<HTMLAudioElement | null> {
    for (let i = 0; i < urls.length; i++) {
      const url = urls[i];
      console.log(`🔄 Trying ${type} sound URL ${i + 1}/${urls.length}: ${url.substring(0, 50)}...`);
      
      try {
        const audio = new Audio();
        audio.volume = type === 'hover' ? 0.6 : 0.7;
        audio.preload = 'metadata';
        audio.crossOrigin = 'anonymous';
        
        // Create a promise to wait for load or error
        const loadPromise = new Promise<HTMLAudioElement | null>((resolve) => {
          const timeout = setTimeout(() => {
            console.warn(`⏰ ${type} sound URL ${i + 1} timeout`);
            resolve(null);
          }, 3000);

          audio.addEventListener('canplaythrough', () => {
            clearTimeout(timeout);
            console.log(`✅ ${type} sound loaded successfully from URL ${i + 1}!`);
            resolve(audio);
          }, { once: true });

          audio.addEventListener('error', () => {
            clearTimeout(timeout);
            console.warn(`❌ ${type} sound URL ${i + 1} failed`);
            resolve(null);
          }, { once: true });
        });

        audio.src = url;
        const result = await loadPromise;
        
        if (result) {
          return result;
        }
      } catch (error) {
        console.warn(`❌ ${type} sound URL ${i + 1} threw error:`, error);
      }
    }
    
    console.warn(`❌ All ${type} sound URLs failed, using Web Audio fallback`);
    return null;
  }

  private async loadCustomSounds() {
    // Load hover sound with multiple URL attempts
    if (this.customSounds.hover) {
      this.hoverSound = await this.tryLoadAudio(this.alternativeUrls.hover, 'hover');
      
    }

    // Load click sound with multiple URL attempts
    if (this.customSounds.click) {
      this.clickSound = await this.tryLoadAudio(this.alternativeUrls.click, 'click');
    }

    // Load background music with timeout protection (only if provided)
    if (this.customSounds.background) {
      try {
        this.backgroundMusic = new Audio();
        this.backgroundMusic.src = this.customSounds.background;
        this.backgroundMusic.volume = 0.6;
        this.backgroundMusic.loop = true;
        this.backgroundMusic.preload = 'metadata';
        this.backgroundMusic.crossOrigin = 'anonymous';
        
        // Add timeout protection
        const musicTimeout = setTimeout(() => {
          console.warn('⏰ Background music loading timeout, will use fallback');
          if (this.backgroundMusic) {
            this.backgroundMusic = null;
          }
        }, 8000);
        
        this.backgroundMusic.addEventListener('canplaythrough', () => {
          clearTimeout(musicTimeout);
          console.log('✅ Custom background music loaded');
        });
        
        this.backgroundMusic.addEventListener('error', (e) => {
          clearTimeout(musicTimeout);
          console.warn('❌ Custom background music failed to load:', e);
          this.backgroundMusic = null;
        });
      } catch (error) {
        console.warn('❌ Failed to create background music element:', error);
      }
    } else {
      console.log('🎵 No background music URL provided, will use Web Audio ambient');
    }
  }

  // Method to update custom sound URLs
  setCustomSounds(sounds: { hover?: string; click?: string; background?: string }) {
    console.log('🎵 Updating custom sounds:', sounds);
    
    if (sounds.hover) {
      this.customSounds.hover = sounds.hover;
      if (this.hoverSound) {
        this.hoverSound.src = sounds.hover;
        this.hoverSound.load();
      } else {
        this.hoverSound = new Audio(sounds.hover);
        this.hoverSound.volume = 0.6;
      }
    }
    
    if (sounds.click) {
      this.customSounds.click = sounds.click;
      if (this.clickSound) {
        this.clickSound.src = sounds.click;
        this.clickSound.load();
      } else {
        this.clickSound = new Audio(sounds.click);
        this.clickSound.volume = 0.7;
      }
    }
    
    if (sounds.background) {
      this.customSounds.background = sounds.background;
      if (this.backgroundMusic) {
        this.backgroundMusic.src = sounds.background;
        this.backgroundMusic.loop = true;
        this.backgroundMusic.load();
      } else {
        this.backgroundMusic = new Audio(sounds.background);
        this.backgroundMusic.volume = 0.6;
        this.backgroundMusic.loop = true;
      }
    }
  }

  private playTone(frequency: number, duration: number, volume: number = 0.3) {
    if (!this.isEnabled || !this.audioContext) {
      console.log('🔇 Sound disabled or no audio context');
      return;
    }

    try {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(volume, this.audioContext.currentTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);

      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + duration);
      
      console.log(`🔊 Played ${frequency}Hz tone for ${duration}s at volume ${volume}`);
    } catch (error) {
      console.warn('⚠️ Tone playback failed:', error);
    }
  }

  playHover() {
    if (!this.isEnabled) return;
    
    // Try custom sound first if loaded
    if (this.hoverSound && this.customSoundsLoaded.hover) {
      try {
        this.hoverSound.currentTime = 0;
        this.hoverSound.play().then(() => {
          console.log('✅ Custom hover sound played! 🎵');
        }).catch(() => {
          console.log('🎛️ Custom hover playback failed, using Web Audio fallback');
          this.playTone(800, 0.15, 0.4);
        });
        return;
      } catch (error) {
        console.log('🎛️ Custom hover error, using Web Audio fallback');
      }
    }
    
    // Fallback to Web Audio API (always works)
    const status = this.customSounds.hover ? 
      (this.customSoundsLoaded.hover ? 'loaded but failed' : 'loading...') : 
      'not provided';
    console.log(`🎛️ Using Web Audio hover (800Hz) - custom sound: ${status}`);
    this.playTone(800, 0.15, 0.4);
  }

  playClick() {
    if (!this.isEnabled) return;
    
    // Try custom sound first if loaded
    if (this.clickSound && this.customSoundsLoaded.click) {
      try {
        this.clickSound.currentTime = 0;
        this.clickSound.play().then(() => {
          console.log('✅ Custom click sound played! 🎵');
        }).catch(() => {
          console.log('🎛️ Custom click playback failed, using Web Audio fallback');
          this.playTone(1200, 0.1, 0.5);
        });
        return;
      } catch (error) {
        console.log('🎛️ Custom click error, using Web Audio fallback');
      }
    }
    
    // Fallback to Web Audio API (always works)
    const status = this.customSounds.click ? 
      (this.customSoundsLoaded.click ? 'loaded but failed' : 'loading...') : 
      'not provided';
    console.log(`🎛️ Using Web Audio click (1200Hz) - custom sound: ${status}`);
    this.playTone(1200, 0.1, 0.5);
  }

  startBackgroundMusic() {
    if (!this.isEnabled) {
      console.log('🔇 Background music disabled by sound toggle');
      return;
    }
    
    console.log('🎵 ========== STARTING BACKGROUND MUSIC ==========');
    console.log('🎵 backgroundMusic exists:', !!this.backgroundMusic);
    console.log('🎵 backgroundMusic loaded:', this.customSoundsLoaded.background);
    
    if (this.backgroundMusic) {
      console.log('🎵 Audio element details:', {
        src: this.backgroundMusic.src,
        readyState: this.backgroundMusic.readyState,
        paused: this.backgroundMusic.paused,
        currentTime: this.backgroundMusic.currentTime,
        duration: this.backgroundMusic.duration,
        volume: this.backgroundMusic.volume,
        loop: this.backgroundMusic.loop
      });
    }
    
    // Only try custom background music - NO FALLBACK BEEPS
    if (this.backgroundMusic) {
      try {
        // Ensure loop is enabled and volume is set
        this.backgroundMusic.loop = true;
        this.backgroundMusic.volume = 0.6; // Ensure volume is set
        
        // Check if audio is ready
        if (this.backgroundMusic.readyState >= 2) {
          console.log('✅ Background music ready, starting playback at volume:', this.backgroundMusic.volume);
          this.backgroundMusic.play().then(() => {
            console.log('✅✅✅ Custom background music LOOP started successfully! 🔁');
            console.log('🔊 MUSIC IS NOW PLAYING - Volume:', this.backgroundMusic?.volume);
            console.log('🔊 Paused:', this.backgroundMusic?.paused);
            console.log('🔊 CurrentTime:', this.backgroundMusic?.currentTime);
          }).catch((error) => {
            console.error('❌❌❌ Custom background playback failed:', error);
            console.error('Error name:', error.name);
            console.error('Error message:', error.message);
            console.log('🔇 No fallback tones - background will remain silent');
          });
        } else {
          // Audio not ready yet, wait for it to load then play
          console.log('⏳ Background music loading, waiting for ready state...', {
            currentReadyState: this.backgroundMusic.readyState,
            requiredReadyState: 2
          });
          this.backgroundMusic.addEventListener('canplaythrough', () => {
            if (this.backgroundMusic && this.isEnabled) {
              this.backgroundMusic.loop = true;
              this.backgroundMusic.volume = 0.6;
              console.log('✅ Background music NOW ready after loading, attempting play...');
              this.backgroundMusic.play().then(() => {
                console.log('✅✅✅ Custom background music LOOP started (after loading)! 🔁');
                console.log('🔊 MUSIC IS NOW PLAYING - Volume:', this.backgroundMusic?.volume);
              }).catch((error) => {
                console.error('❌❌❌ Custom background playback failed after loading:', error);
                console.error('Error name:', error.name);
                console.error('Error message:', error.message);
                console.log('🔇 No fallback tones - background will remain silent');
              });
            }
          }, { once: true });
        }
        return;
      } catch (error) {
        console.error('❌ Custom background error:', error);
        console.log('🔇 No fallback tones - background will remain silent');
      }
    } else {
      console.log('🔇 No custom background music configured - background will remain silent');
      console.log('💡 Music should load from Dropbox in background after 2 seconds...');
    }
  }

  private playAmbientTones() {
    this.playTone(200, 2.0, 0.1);
    setTimeout(() => {
      this.playTone(300, 2.0, 0.08);
    }, 100);
  }

  private playAmbientTonesLoop() {
    // Play initial ambient tones
    this.playAmbientTones();
    
    // Set up repeating loop every 3 seconds
    const loopInterval = setInterval(() => {
      if (!this.isEnabled) {
        console.log('🔇 Stopping ambient tone loop - sound disabled');
        clearInterval(loopInterval);
        return;
      }
      this.playAmbientTones();
    }, 3000); // Repeat every 3 seconds
    
    console.log('🔁 Web Audio ambient tone LOOP started (3s intervals)');
  }

  setSoundEnabled(enabled: boolean) {
    console.log(`🔊 Sound ${enabled ? 'ENABLED' : 'DISABLED'}`);
    
    // Update isEnabled FIRST before any logic
    this.isEnabled = enabled;
    
    // Stop background music when disabling sound
    if (!enabled && this.backgroundMusic && !this.backgroundMusic.paused) {
      this.backgroundMusic.pause();
      this.backgroundMusic.currentTime = 0;
      console.log('⏸️ Background music stopped');
    }
    // Restart background music when enabling sound
    else if (enabled && this.backgroundMusic) {
      this.startBackgroundMusic();
      console.log('▶️ Background music restarted');
    }
  }

  toggleSound() {
    this.setSoundEnabled(!this.isEnabled);
    return this.isEnabled;
  }

  // Test all sounds loudly
  testAllSounds() {
    console.log('🧪 TESTING ALL SOUNDS AT MAX VOLUME...');
    
    setTimeout(() => {
      console.log('🧪 LOUD HOVER TEST');
      this.playTone(800, 0.3, 0.8);
    }, 500);
    
    setTimeout(() => {
      console.log('🧪 LOUD CLICK TEST');
      this.playTone(1200, 0.3, 0.9);
    }, 1000);
    
    setTimeout(() => {
      console.log('🧪 LOUD AMBIENT TEST');
      this.playTone(400, 1.0, 0.6);
    }, 1500);

    setTimeout(() => {
      console.log('🧪 CHORD TEST');
      this.playTone(440, 0.5, 0.3); // A note
      this.playTone(554, 0.5, 0.3); // C# note  
      this.playTone(659, 0.5, 0.3); // E note
    }, 2500);
  }

  // Different sounds for testing
  testVariety() {
    console.log('🧪 TESTING SOUND VARIETY...');
    
    const notes = [440, 494, 523, 587, 659, 698, 784]; // Musical scale
    
    notes.forEach((freq, index) => {
      setTimeout(() => {
        console.log(`🎵 Playing note ${index + 1}: ${freq}Hz`);
        this.playTone(freq, 0.4, 0.5);
      }, index * 600);
    });
  }
}

// Create singleton instance
const soundManager = new HybridSoundManager();

// Export functions
export const playHoverSound = () => soundManager.playHover();
export const playClickSound = () => soundManager.playClick();
export const startBackgroundMusic = () => soundManager.startBackgroundMusic();
export const setSoundEnabled = (enabled: boolean) => soundManager.setSoundEnabled(enabled);
export const toggleSound = () => soundManager.toggleSound();
export const setCustomSounds = (sounds: { hover?: string; click?: string; background?: string }) => 
  soundManager.setCustomSounds(sounds);

// Global test functions
if (typeof window !== 'undefined') {
  (window as any).testAllSounds = () => soundManager.testAllSounds();
  (window as any).testVariety = () => soundManager.testVariety();
  (window as any).setCustomSounds = (sounds: any) => soundManager.setCustomSounds(sounds);
  (window as any).dropboxHelp = () => {
    console.log('📦 DROPBOX SETUP GUIDE:');
    console.log('');
    console.log('1️⃣ Upload your sound files to Dropbox');
    console.log('2️⃣ Right-click the file → Share → Create link');
    console.log('3️⃣ Copy the share link (looks like: https://www.dropbox.com/scl/fi/...)');
    console.log('4️⃣ Replace ?dl=0 with ?dl=1 at the end');
    console.log('');
    console.log('📋 EXAMPLE:');
    console.log('❌ https://www.dropbox.com/scl/fi/abc123/sound.mp3?dl=0');
    console.log('✅ https://www.dropbox.com/scl/fi/abc123/sound.mp3?dl=1');
    console.log('');
    console.log('🧪 TEST YOUR LINKS:');
    console.log('setCustomSounds({hover: "YOUR_DROPBOX_LINK_HERE"})');
    console.log('');
    console.log('📁 YOUR DROPBOX FOLDER:');
    console.log('https://www.dropbox.com/scl/fo/ddv958mko7b6ek5nm12u0/AFepIEGDlRyUFxqjrNZ2Vo4');
  };
  (window as any).soundStatus = () => {
    console.log('🎵 SOUND SYSTEM STATUS:');
    console.log('Hover custom loaded:', soundManager.customSoundsLoaded.hover);
    console.log('Click custom loaded:', soundManager.customSoundsLoaded.click);
    console.log('Background custom loaded:', soundManager.customSoundsLoaded.background);
    console.log('Sound enabled:', soundManager.isEnabled);
    console.log('');
    console.log('📋 CURRENT URLS:');
    console.log('Hover:', soundManager.customSounds.hover);
    console.log('Click:', soundManager.customSounds.click);
    console.log('Background:', soundManager.customSounds.background);
  };
  
  (window as any).fixDropboxUrls = () => {
    console.log('🔧 DROPBOX URL FIXER:');
    console.log('');
    
    const urls = {
      hover: soundManager.customSounds.hover,
      click: soundManager.customSounds.click,
      background: soundManager.customSounds.background
    };
    
    Object.entries(urls).forEach(([type, url]) => {
      if (url) {
        console.log(`${type.toUpperCase()}:`);
        console.log('Current:', url);
        
        // Check if it needs fixing
        if (url.includes('?dl=0')) {
          const fixed = url.replace('?dl=0', '?dl=1');
          console.log('✅ Fixed:', fixed);
          console.log(`To apply: setCustomSounds({${type}: "${fixed}"})`);
        } else if (url.includes('?dl=1')) {
          console.log('✅ Already correct format');
        } else {
          console.log('⚠️ Unusual format - may need manual fixing');
        }
        console.log('');
      }
    });
  };
  
  (window as any).testSingleUrl = async (url: string) => {
    console.log('🧪 TESTING SINGLE URL:', url);
    const audio = await soundManager.loadSingleCustomSound(url, 0.5);
    if (audio) {
      console.log('✅ URL works! Playing test...');
      audio.play().catch(e => console.warn('Playback failed:', e));
    } else {
      console.log('❌ URL failed to load');
    }
  };
  (window as any).soundManager = soundManager;
  
  // Manual background music control for debugging
  (window as any).playMusic = () => {
    console.log('🎵 MANUAL MUSIC PLAY TEST');
    soundManager.startBackgroundMusic();
  };
  
  (window as any).checkMusicStatus = () => {
    console.log('🎵 MUSIC STATUS CHECK:');
    console.log('- Sound enabled:', soundManager.isEnabled);
    console.log('- Background music exists:', !!soundManager.backgroundMusic);
    console.log('- Background music loaded:', soundManager.customSoundsLoaded.background);
    if (soundManager.backgroundMusic) {
      console.log('- Volume:', soundManager.backgroundMusic.volume);
      console.log('- Paused:', soundManager.backgroundMusic.paused);
      console.log('- Current time:', soundManager.backgroundMusic.currentTime);
      console.log('- Duration:', soundManager.backgroundMusic.duration);
      console.log('- Ready state:', soundManager.backgroundMusic.readyState);
      console.log('- Loop:', soundManager.backgroundMusic.loop);
      console.log('- Src:', soundManager.backgroundMusic.src);
    }
  };
  
  console.log('🎵 PIXETA SOUND SYSTEM READY - YOUR CUSTOM DROPBOX SOUNDS LOADING!');
  console.log('✅ Web Audio beeps work immediately');
  console.log('🔄 Your custom sounds: hover.wav, click.wav, background-space.mp3');
  console.log('📦 Loading from Dropbox in background...');
  console.log('');
  console.log('🔊 Commands:');
  console.log('  - playMusic() - 🎵 MANUALLY START BACKGROUND MUSIC (use this to test!)');
  console.log('  - checkMusicStatus() - 🔍 Check if music is playing and all status');
  console.log('  - testAllSounds() - Test both fallback and custom sounds');
  console.log('  - soundStatus() - Check loading status + show URLs');
  console.log('  - fixDropboxUrls() - Check and fix your Dropbox URLs');
  console.log('  - testSingleUrl("URL") - Test any URL manually');
  console.log('  - dropboxHelp() - Dropbox setup guide');
  console.log('  - soundManager.playHover() - Test hover sound');
  console.log('  - soundManager.playClick() - Test click sound');
}