import React, { useEffect, useState } from 'react';
import { Check, Copy, Download, MessageCircle, Share2, Smartphone, Square } from 'lucide-react';
import { generateHoroscopeCardImage } from '../utils/shareCardGenerator';
import { getPublicSiteUrl } from '../config/siteConfig';
import { trackHoroscopeEvent } from '../services/telemetryStore';

export default function ShareStudio({ result }) {
  const [format, setFormat] = useState('story'); // 'story' (9:16) | 'post' (4:5)
  const [previewUrl, setPreviewUrl] = useState('');
  const [imageBlob, setImageBlob] = useState(null);
  const [toast, setToast] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    if (!result) return undefined;

    generateHoroscopeCardImage(result, format).then(({ dataUrl, blob }) => {
      if (!cancelled) {
        setPreviewUrl(dataUrl);
        setImageBlob(blob);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [result, format]);

  if (!result) return null;

  const shareUrl = getPublicSiteUrl({
    birthDate: result.input.birthDate,
    birthTime: result.input.birthTime,
  });

  const shareText = `🔮 Cuando nací (${result.input.formattedBirthDate}), EE. UU. estaba atacando/interviniendo en ${result.primaryConflict.country} (${result.primaryConflict.operation}). ¿Y cuando naciste tú? Míralo aquí:`;

  function notify(msg) {
    setToast(msg);
    setTimeout(() => setToast((prev) => (prev === msg ? '' : prev)), 4000);
  }

  function downloadImage(customMsg) {
    if (!previewUrl) return;
    const link = document.createElement('a');
    link.download = `horoscopo-belico-${format === 'story' ? 'historia' : 'post'}.png`;
    link.href = previewUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    trackHoroscopeEvent('download_image', { format, country: result.primaryConflict.country });
    notify(customMsg || '✅ Imagen descargada con el enlace de tu web.');
  }

  async function tryNativeImageShare(network) {
    trackHoroscopeEvent('share_click', { network, format, country: result.primaryConflict.country });

    if (imageBlob && navigator.canShare) {
      const file = new File([imageBlob], `horoscopo-belico-${format}.png`, { type: 'image/png' });
      if (navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            title: 'Oráculo del Pentágono',
            text: `${shareText} ${shareUrl}`,
            files: [file],
          });
          return true;
        } catch (err) {
          if (err?.name === 'AbortError') return true;
        }
      }
    }
    return false;
  }

  async function handleInstagram() {
    const ok = await tryNativeImageShare('instagram');
    if (ok) return;
    try {
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
    } catch {
      // ignore
    }
    downloadImage('📸 Imagen descargada y link copiado: lista para subir a tu Historia o Feed de Instagram.');
  }

  async function handleWhatsApp() {
    const ok = await tryNativeImageShare('whatsapp');
    if (ok) return;
    window.open(
      `https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`,
      '_blank',
      'noopener,noreferrer'
    );
  }

  async function handleFacebook() {
    const ok = await tryNativeImageShare('facebook');
    if (ok) return;
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(
        shareText
      )}`,
      '_blank',
      'noopener,noreferrer'
    );
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
      setCopied(true);
      notify('🔗 Enlace copiado para pegar en tus redes.');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      notify('Copia el enlace desde la barra del navegador.');
    }
  }

  return (
    <section className="share-box">
      <div className="share-box-top">
        <h3>Compartir mi resultado</h3>
        <div className="format-pills">
          <button
            type="button"
            className={format === 'story' ? 'active' : ''}
            onClick={() => setFormat('story')}
          >
            <Smartphone size={14} /> Historia (9:16)
          </button>
          <button
            type="button"
            className={format === 'post' ? 'active' : ''}
            onClick={() => setFormat('post')}
          >
            <Square size={14} /> Post (4:5)
          </button>
        </div>
      </div>

      {previewUrl && (
        <div className={`card-preview ${format === 'story' ? 'is-story' : 'is-post'}`}>
          <img src={previewUrl} alt={`Tarjeta de ${result.primaryConflict.country}`} />
        </div>
      )}

      <button type="button" className="download-main-btn" onClick={() => downloadImage()}>
        <Download size={18} />
        <span>Descargar imagen ({format === 'story' ? 'Historia' : 'Publicación'})</span>
      </button>

      <div className="quick-social-row">
        <button type="button" className="social-btn ig" onClick={handleInstagram}>
          <Share2 size={15} /> Instagram
        </button>
        <button type="button" className="social-btn wa" onClick={handleWhatsApp}>
          <MessageCircle size={15} /> WhatsApp
        </button>
        <button type="button" className="social-btn fb" onClick={handleFacebook}>
          <Share2 size={15} /> Facebook
        </button>
        <button type="button" className="social-btn copy" onClick={handleCopy}>
          {copied ? <Check size={15} /> : <Copy size={15} />}
          {copied ? 'Copiado' : 'Copiar link'}
        </button>
      </div>

      {toast && <p className="toast-note">{toast}</p>}
    </section>
  );
}
