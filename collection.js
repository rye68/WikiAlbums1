let currentExpandedAlbum = null;
let currentFilter = 'all';

function toggleAlbum(albumId) {
    const albumCard = document.querySelector(`[data-album="${albumId}"]`);
    
    if (!albumCard) return;
    
    // If this album is already expanded, collapse it
    if (albumCard.classList.contains('expanded')) {
        albumCard.classList.remove('expanded');
        currentExpandedAlbum = null;
        // Scroll back to the album position
        albumCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
    }
    
    // Collapse any other expanded album
    if (currentExpandedAlbum) {
        const previousAlbum = document.querySelector(`[data-album="${currentExpandedAlbum}"]`);
        if (previousAlbum) {
            previousAlbum.classList.remove('expanded');
        }
    }
    
    // Expand the clicked album
    albumCard.classList.add('expanded');
    currentExpandedAlbum = albumId;
    
    // Scroll to the expanded album
    albumCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Filter albums by genre
function filterAlbums(genre) {
    const albums = document.querySelectorAll('.album-card');
    const genreTags = document.querySelectorAll('.genre-tag');
    
    // Update active tag
    genreTags.forEach(tag => {
        if (tag.dataset.genre === genre) {
            tag.classList.add('active');
        } else {
            tag.classList.remove('active');
        }
    });
    
    // Filter albums
    albums.forEach(album => {
        const albumGenres = album.dataset.genres || '';
        
        if (genre === 'all' || albumGenres.includes(genre)) {
            album.classList.remove('hidden');
            // Add smooth appearance
            album.style.opacity = '0';
            album.style.transform = 'scale(0.9)';
            setTimeout(() => {
                album.style.opacity = '1';
                album.style.transform = 'scale(1)';
            }, 50);
        } else {
            album.classList.add('hidden');
            // If this album is expanded, collapse it
            if (album.classList.contains('expanded')) {
                album.classList.remove('expanded');
                currentExpandedAlbum = null;
            }
        }
    });
    
    currentFilter = genre;
    
    // Update the section title based on filter
    const sectionTitle = document.querySelector('.section-title');
    if (genre === 'all') {
        sectionTitle.textContent = 'Featured Albums';
    } else {
        const genreName = genre.charAt(0).toUpperCase() + genre.slice(1);
        sectionTitle.textContent = `${genreName} Albums`;
    }
}

// Close expanded album with escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && currentExpandedAlbum) {
        const albumCard = document.querySelector(`[data-album="${currentExpandedAlbum}"]`);
        if (albumCard) {
            albumCard.classList.remove('expanded');
            currentExpandedAlbum = null;
        }
    }
});

// Close expanded album when clicking outside (optional)
document.addEventListener('click', (e) => {
    if (currentExpandedAlbum && 
        !e.target.closest('.album-card') && 
        !e.target.classList.contains('view-info-btn')) {
        const albumCard = document.querySelector(`[data-album="${currentExpandedAlbum}"]`);
        if (albumCard) {
            albumCard.classList.remove('expanded');
            currentExpandedAlbum = null;
        }
    }
});

// Also open modal when clicking the album card itself (not just the button)
document.querySelectorAll('.album-card').forEach(card => {
    card.addEventListener('click', (e) => {
        // Only trigger if we didn't click the button or close button
        if (!e.target.closest('.view-info-btn') && !e.target.closest('.close-album-btn')) {
            const albumId = card.dataset.album;
            toggleAlbum(albumId);
        }
    });
});

// Initialize genre filter buttons
document.addEventListener('DOMContentLoaded', () => {
    const genreTags = document.querySelectorAll('.genre-tag');
    genreTags.forEach(tag => {
        tag.addEventListener('click', () => {
            const genre = tag.dataset.genre;
            filterAlbums(genre);
        });
    });
});