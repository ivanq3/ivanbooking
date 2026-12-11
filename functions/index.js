const { randomUUID } = require('node:crypto');
const busboy = require('busboy');
const cors = require('cors')({ origin: true });
const { initializeApp } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const { getStorage } = require('firebase-admin/storage');
const { https } = require('firebase-functions/v1');

initializeApp();
const bucketName = 'ivan-booking.appspot.com';

function readImage(req) {
  return new Promise((resolve, reject) => {
    const upload = busboy({ headers: req.headers, limits: { files: 1 } });
    const chunks = [];
    let image;
    let previousPath;

    upload.on('file', (_name, file, { filename, mimeType }) => {
      image = { filename, mimeType };
      file.on('data', (chunk) => chunks.push(chunk));
      file.on('error', reject);
    });
    upload.on('field', (name, value) => {
      if (name === 'oldImagePath') previousPath = value;
    });
    upload.on('filesLimit', () => reject(new Error('Expected one image')));
    upload.on('error', reject);
    upload.on('close', () => {
      if (!image || !image.filename || chunks.length === 0) {
        reject(new Error('Expected an image'));
        return;
      }
      try {
        resolve({
          ...image,
          data: Buffer.concat(chunks),
          previousPath: previousPath ? decodeURIComponent(previousPath) : undefined,
        });
      } catch (error) {
        reject(error);
      }
    });
    upload.end(req.rawBody);
  });
}

exports.storeImage = https.onRequest((req, res) => cors(req, res, async () => {
  if (req.method !== 'POST') {
    res.set('Allow', 'POST').status(405).json({ message: 'Not allowed.' });
    return;
  }

  const idToken = req.headers.authorization?.match(/^Bearer (\S+)$/)?.[1];
  if (!idToken) {
    res.status(401).json({ error: 'Unauthorized!' });
    return;
  }
  try {
    await getAuth().verifyIdToken(idToken);
  } catch {
    res.status(401).json({ error: 'Unauthorized!' });
    return;
  }

  let image;
  try {
    image = await readImage(req);
  } catch {
    res.status(400).json({ error: 'Invalid image upload.' });
    return;
  }

  const id = randomUUID();
  const imagePath = image.previousPath || 'images/' + id + '-' + image.filename;
  try {
    await getStorage().bucket(bucketName).file(imagePath).save(image.data, {
      resumable: false,
      metadata: {
        contentType: image.mimeType,
        metadata: { firebaseStorageDownloadTokens: id },
      },
    });
  } catch (error) {
    console.error('Image upload failed', error);
    res.status(500).json({ error: 'Image upload failed.' });
    return;
  }

  const imageUrl = 'https://firebasestorage.googleapis.com/v0/b/' + bucketName +
    '/o/' + encodeURIComponent(imagePath) + '?alt=media&token=' + id;
  res.status(201).json({ imageUrl, imagePath });
}));
