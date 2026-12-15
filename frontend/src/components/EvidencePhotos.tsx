import { filesURL } from '../config/axios';
import type { Report } from '../types/report';

interface EvidencePhotosProps {
    photos: Report['PhotoEvidences'];
}

// Thumbnails of the report photos; each one opens the full image
function EvidencePhotos({ photos }: EvidencePhotosProps) {
    const validPhotos = (photos ?? []).filter(photo => photo.filePath);

    if (validPhotos.length === 0) {
        return <p>Sin evidencias adjuntas</p>;
    }

    return (
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {validPhotos.map(photo => (
                <a key={photo.idPhoto} href={`${filesURL}${photo.filePath}`} target="_blank" rel="noreferrer">
                    <img
                        src={`${filesURL}${photo.filePath}`}
                        alt={`Evidencia ${photo.idPhoto}`}
                        style={{ width: '96px', height: '96px', objectFit: 'cover', borderRadius: '6px' }}
                    />
                </a>
            ))}
        </div>
    );
}

export default EvidencePhotos;
