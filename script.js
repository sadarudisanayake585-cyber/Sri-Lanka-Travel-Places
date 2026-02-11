function handleDownload() {
    const input = document.getElementById('urlInput');
    const resultContainer = document.getElementById('result-container');
    const url = input.value.trim();

    if (!url) {
        alert('Please enter a valid URL first!');
        return;
    }

    // Show loading state
    resultContainer.classList.remove('hidden');
    resultContainer.innerHTML = `
        <div class="flex items-center gap-4 animate-pulse">
            <div class="w-24 h-24 bg-gray-700 rounded-lg flex items-center justify-center">
                <svg class="w-10 h-10 text-gray-500 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            </div>
            <div class="flex-grow">
                <h3 class="text-lg font-semibold text-white">Fetching Video Info...</h3>
                <div class="mt-2 h-2 bg-gray-700 rounded-full overflow-hidden w-full">
                    <div class="h-full bg-gradient-to-r from-purple-500 to-pink-500 animate-[width_2s_ease-in-out_infinite] w-1/3"></div>
                </div>
            </div>
        </div>
    `;

    // Simulate API delay
    setTimeout(() => {
        // Mock Result
        resultContainer.innerHTML = `
            <div class="flex flex-col md:flex-row gap-6 animate-fade-in-up">
                <div class="relative w-full md:w-1/3 aspect-video bg-gray-900 rounded-lg overflow-hidden border border-gray-700 group">
                    <img src="https://source.unsplash.com/random/400x225/?video,tech" alt="Video Thumbnail" class="w-full h-full object-cover opacity-80 group-hover:scale-105 transition duration-500">
                    <div class="absolute inset-0 flex items-center justify-center">
                       <div class="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                          <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                       </div>
                    </div>
                </div>
                <div class="flex-grow space-y-4">
                    <div>
                        <h3 class="text-xl font-bold text-white mb-1">Awesome Social Media Video</h3>
                        <p class="text-sm text-gray-400">Source: ${identifySource(url)} • Duration: 0:45 • Quality: 1080p</p>
                    </div>
                    
                    <div class="grid grid-cols-2 gap-3">
                        <button class="flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 text-white px-4 py-3 rounded-lg transition border border-gray-600 font-medium">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                             Download MP4 (HD)
                        </button>
                         <button class="flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 text-white px-4 py-3 rounded-lg transition border border-gray-600 font-medium">
                             <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"></path></svg>
                             Download MP3
                        </button>
                    </div>
                    <div class="text-xs text-gray-500 text-center mt-2">
                        Download will start automatically.
                    </div>
                </div>
            </div>
        `;
    }, 2000);
}

function identifySource(url) {
    if (url.includes('youtube') || url.includes('youtu.be')) return 'YouTube';
    if (url.includes('facebook') || url.includes('fb.watch')) return 'Facebook';
    if (url.includes('instagram')) return 'Instagram';
    if (url.includes('tiktok')) return 'TikTok';
    return 'Social Media';
}
