const familyPhotos = import.meta.glob('../assets/Photos/Family/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}', {
  eager: true,
  import: 'default',
});

const couplePhotos = import.meta.glob('../assets/Photos/Couples/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}', {
  eager: true,
  import: 'default',
});

const portraitPhotos = import.meta.glob('../assets/Photos/Portrait/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}', {
  eager: true,
  import: 'default',
});

function normalizePhotos(modules) {
  return Object.entries(modules)
    .map(([path, src]) => ({
      name: path.split('/').pop(),
      src,
    }))
    .sort((first, second) => first.name.localeCompare(second.name, undefined, { numeric: true }));
}

export const photoCollections = {
  Family: normalizePhotos(familyPhotos),
  Couples: normalizePhotos(couplePhotos),
  Portrait: normalizePhotos(portraitPhotos),
};

export function getCollectionCover(folder, preferredName) {
  const photos = photoCollections[folder] || [];
  return {
    image: photos.find((photo) => photo.name === preferredName)?.src || photos[0]?.src || '',
    count: photos.length,
  };
}
