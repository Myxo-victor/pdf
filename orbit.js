/**
 * Orbitjs Slide Engine V3
 * A professional, high-performance physical sliding engine.
 * Features: Touch/Swipe, Pause on Hover, Auto-generated Nav Dots, Seamless Infinite Loop.
 *@author Myxo victor
 */

const orbit = {
    _sliders: [],

    /**
     * Initialize the sliding logic
     * @param {Object} config - { IDs: ['id1', 'id2'], interval: 4000, dots: true, pauseOnHover: true }
     */
    slides: function(config) {
        const ids = config.IDs || [];
        const interval = config.interval || 4000;
        const showDots = config.dots !== false;
        const pauseOnHover = config.pauseOnHover !== false;
        
        const elements = ids.map(id => document.getElementById(id)).filter(el => el !== null);
        if (elements.length === 0) return;

        const wrapper = elements[0].parentElement;
        const originalCount = elements.length;

        // 1. Setup Wrapper
        wrapper.style.position = 'relative';
        wrapper.style.overflow = 'hidden';
        wrapper.style.touchAction = 'pan-y'; // Allow vertical scroll but capture horizontal

        // 2. Create Seamless Track (Infinite Loop)
        const track = document.createElement('div');
        track.className = 'sidon-track';
        track.style.display = 'flex';
        track.style.width = '100%';
        track.style.height = '100%';
        track.style.transition = 'transform 0.8s cubic-bezier(0.645, 0.045, 0.355, 1)';
        track.style.willChange = 'transform';

        // Prepare elements for track (Add clones for seamless loop)
        const firstClone = elements[0].cloneNode(true);
        const lastClone = elements[elements.length - 1].cloneNode(true);
        
        // Add ID suffixes to clones to avoid duplicate ID issues
        firstClone.id += '-clone';
        lastClone.id += '-clone';

        const trackElements = [lastClone, ...elements, firstClone];

        trackElements.forEach(el => {
            el.style.flex = '0 0 100%';
            el.style.width = '100%';
            el.style.height = '100%';
            el.style.objectFit = 'cover';
            track.appendChild(el);
        });

        wrapper.appendChild(track);

        // 3. Initial Position (Offset by 1 because of the lastClone at index 0)
        let currentIndex = 1;
        track.style.transform = `translateX(-100%)`;

        const state = {
            wrapper: wrapper,
            track: track,
            originalCount: originalCount,
            currentIndex: currentIndex,
            interval: interval,
            timer: null,
            started: false,
            isTransitioning: false,
            dots: []
        };

        // 4. Navigation Dots
        if (showDots) this._createDots(wrapper, state);

        // 5. Interaction Listeners
        if (pauseOnHover) {
            wrapper.addEventListener('mouseenter', () => this._pause(state));
            wrapper.addEventListener('mouseleave', () => this._start(state));
        }

        this._addTouchListeners(wrapper, state);
        
        // 6. Transition Management (for Infinite Loop)
        track.addEventListener('transitionend', () => this._handleTransitionEnd(state));

        this._sliders.push(state);
        this._observe(wrapper, state);
    },

    _createDots: function(wrapper, state) {
        const dotsContainer = document.createElement('div');
        dotsContainer.style.cssText = 'position:absolute;bottom:20px;left:50%;transform:translateX(-50%);display:flex;gap:10px;z-index:20;';
        
        for (let i = 0; i < state.originalCount; i++) {
            const dot = document.createElement('div');
            dot.style.cssText = 'width:10px;height:10px;border-radius:50%;background:rgba(255,255,255,0.5);cursor:pointer;transition:0.3s;';
            if (i === 0) dot.style.background = '#fff';
            
            dot.onclick = () => this._goTo(state, i + 1);
            dotsContainer.appendChild(dot);
            state.dots.push(dot);
        }
        wrapper.appendChild(dotsContainer);
    },

    _updateDots: function(state) {
        if (state.dots.length === 0) return;
        // Map current index back to 0-based dot index
        let activeDot = state.currentIndex - 1;
        if (activeDot >= state.originalCount) activeDot = 0;
        if (activeDot < 0) activeDot = state.originalCount - 1;

        state.dots.forEach((dot, i) => {
            dot.style.background = i === activeDot ? '#fff' : 'rgba(255,255,255,0.5)';
            dot.style.transform = i === activeDot ? 'scale(1.2)' : 'scale(1)';
        });
    },

    _addTouchListeners: function(wrapper, state) {
        let startX = 0;
        wrapper.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            this._pause(state);
        }, {passive: true});

        wrapper.addEventListener('touchend', (e) => {
            let endX = e.changedTouches[0].clientX;
            let diff = startX - endX;
            if (Math.abs(diff) > 50) { // Threshold
                diff > 0 ? this._next(state) : this._prev(state);
            }
            this._start(state);
        }, {passive: true});
    },

    _handleTransitionEnd: function(state) {
        state.isTransitioning = false;
        // Jump without animation if at clones
        if (state.currentIndex === 0) {
            state.track.style.transition = 'none';
            state.currentIndex = state.originalCount;
            state.track.style.transform = `translateX(-${state.currentIndex * 100}%)`;
        } else if (state.currentIndex === state.originalCount + 1) {
            state.track.style.transition = 'none';
            state.currentIndex = 1;
            state.track.style.transform = `translateX(-100%)`;
        }
        this._updateDots(state);
    },

    _goTo: function(state, index) {
        if (state.isTransitioning) return;
        state.isTransitioning = true;
        state.currentIndex = index;
        state.track.style.transition = 'transform 0.8s cubic-bezier(0.645, 0.045, 0.355, 1)';
        state.track.style.transform = `translateX(-${index * 100}%)`;
        this._updateDots(state);
    },

    _next: function(state) {
        this._goTo(state, state.currentIndex + 1);
    },

    _prev: function(state) {
        this._goTo(state, state.currentIndex - 1);
    },

    _observe: function(target, state) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !state.started) {
                    this._start(state);
                    state.started = true;
                }
            });
        }, { threshold: 0.4 });
        observer.observe(target);
    },

    _start: function(state) {
        if (state.timer) clearInterval(state.timer);
        state.timer = setInterval(() => this._next(state), state.interval);
    },

    _pause: function(state) {
        clearInterval(state.timer);
    }
};
