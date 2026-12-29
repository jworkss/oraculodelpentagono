import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Image as ImageIcon,
  Link2,
  MessageCircle,
  Share2,
  Smartphone,
  Square,
} from 'lucide-react';
import { generateHoroscopeCardImage } from '../utils/shareCardGenerator';
import { getDisplayDomain, getPublicSiteUrl } from '../config/siteConfig';
import { trackHoroscopeEvent } from '../services/telemetryStore';

export default function ShareStudio({ result, userName }) {
  const [format, setFormat] = useState('story'); // 'story' (9:16) | 'post' (4:5)
  const [customDomain, setCustomDomain] = useState('');
  const [previewUrl, setPreviewUrl] = useState('');
  const [imageBlob, setImageBlob] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    let cancelled = false;
    if (!result) return undefined;

    async function renderCard() {
      setIsGenerating(true);
      try {
        const { dataUrl, blob } = await generateHoroscopeCardImage(result, format, {
          userName,
          customDomain,
        });
        if (!cancelled) {
          setPreviewUrl(dataUrl);
          setImageBlob(blob);
        }
      } catch (err) {
        console.error('Error generando imagen:', err);
      } finally {
        if (!cancelled) setIsGenerating(false);
      }
    }

    renderCard();
    return () => {
      cancelled = true;
    };
  }, [result, format, userName, customDomain]);

  if (!result) return null;

  const shareUrl = customDomain.trim()
    ? `https://${getDisplayDomain(customDomain)}`
    : getPublicSiteUrl({
        birthDate: result.input.birthDate,
        birthTime: result.input.birthTime,
        offsetHours: result.input.offsetHours,
        userName,
      });

  const shareText = `🔮 Mi Carta Astral Bélica: Cuando nací (${result.input.formattedBirthDate}, ${result.input.birthTime} hs), EE. UU. estaba interviniendo en ${result.primaryConflict.country} (${result.primaryConflict.operation}).\n\n¿A qué país atacaba cuando naciste tú? Descúbrelo aquí:`;

  function showToast(msg) {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? '' : prev));
    }, 4500);
  }

  function triggerDownload(overrideFormatLabel) {
    if (!previewUrl) return;
    const slugCountry = result.primaryConflict.country
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const fileName = `carta-belica-${slugCountry}-${format === 'story' ? 'historia-9x16' : 'post-4x5'}.png`;

    const link = document.createElement('a');
    link.download = fileName;
    link.href = previewUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    trackHoroscopeEvent('download_image', {
      format,
      country: result.primaryConflict.country,
    });

    if (overrideFormatLabel) {
      showToast(overrideFormatLabel);
    } else {
      showToast(
        `Imagen ${format === 'story' ? 'Historia (9:16)' : 'Publicación (4:5)'} descargada con el enlace de tu web.`
      );
    }
  }

  async function handleNativeShare(networkName = 'native') {
    trackHoroscopeEvent('share_click', {
      network: networkName,
      format,
      country: result.primaryConflict.country,
    });

    if (imageBlob && navigator.canShare) {
      const file = new File(
        [imageBlob],
        `carta-astral-belica-${format === 'story' ? 'story' : 'post'}.png`,
        { type: 'image/png' }
      );

      if (navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            title: 'Mi Carta Astral Bélica — Oráculo del Pentágono',
            text: `${shareText} ${shareUrl}`,
            files: [file],
          });
          return true;
        } catch (err) {
          if (err?.name === 'AbortError') return true;
        }
      }
    }

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Mi Carta Astral Bélica — Oráculo del Pentágono',
          text: shareText,
          url: shareUrl,
        });
        return true;
      } catch (err) {
        if (err?.name === 'AbortError') return true;
      }
    }

    return false;
  }

  async function handleInstagramShare(targetMode) {
    // Si cambia entre Historia (9:16) y Post (4:5), sincronizamos el formato
    if (targetMode !== format) {
      setFormat(targetMode);
    }

    // En móvil abre el menú nativo de Instagram Stories / Feed con la imagen adjunta
    const sharedNatively = await handleNativeShare(`instagram_${targetMode}`);
    if (sharedNatively) return;

    // En escritorio descarga la imagen lista y copia el texto + enlace al portapapeles
    try {
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
    } catch {
      // Ignorar si portapapeles no disponible
    }
    triggerDownload(
      targetMode === 'story'
        ? '📸 Imagen 9:16 descargada y enlace copiado: lista para subir a tu Historia de Instagram o Estado.'
        : '📸 Imagen 4:5 descargada y texto copiado: lista para publicar en tu Feed de Instagram.'
    );
  }

  async function handleWhatsAppShare(mode = 'chat') {
    trackHoroscopeEvent('share_click', {
      network: `whatsapp_${mode}`,
      format,
      country: result.primaryConflict.country,
    });

    if (mode === 'story') {
      const sharedNatively = await handleNativeShare('whatsapp_status');
      if (sharedNatively) return;
      triggerDownload('🟢 Imagen descargada: súbela directo a tu Estado de WhatsApp.');
      return;
    }

    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  }

  async function handleFacebookShare(mode = 'post') {
    trackHoroscopeEvent('share_click', {
      network: `facebook_${mode}`,
      format,
      country: result.primaryConflict.country,
    });

    if (mode === 'story') {
      const sharedNatively = await handleNativeShare('facebook_story');
      if (sharedNatively) return;
      triggerDownload('🔵 Imagen 9:16 descargada: lista para subir a tu Historia de Facebook.');
      return;
    }

    const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      shareUrl
    )}&quote=${encodeURIComponent(shareText)}`;
    window.open(fbUrl, '_blank', 'noopener,noreferrer');
  }

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
      setCopiedLink(true);
      showToast('🔗 Texto y enlace personalizado copiados al portapapeles.');
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      showToast('No se pudo copiar automáticamente; selecciona el enlace abajo.');
    }
  }

  return (
    <section id="compartir-carta" className="share-studio-card">
      <div className="share-studio-header">
        <div>
          <span className="share-eyebrow">✦ ESTUDIO DE DIFUSIÓN ASTRAL ✦</span>
          <h3>Descarga tu Carta o Compártela en Historias y Publicaciones</h3>
          <p>
            La imagen incluye automáticamente el enlace de la web en el pie para que tus amigos entren a calcular la suya.
          </p>
        </div>
      </div>

      <div className="share-studio-layout">
        {/* Vista previa en vivo del PNG generado */}
        <div className="share-preview-column">
          <div className="format-switcher" role="tablist" aria-label="Formato de imagen">
            <button
              type="button"
              className={`format-tab ${format === 'story' ? 'active' : ''}`}
              onClick={() => setFormat('story')}
            >
              <Smartphone size={16} />
              <span>Historia 9:16 (IG / WhatsApp / FB)</span>
            </button>
            <button
              type="button"
              className={`format-tab ${format === 'post' ? 'active' : ''}`}
              onClick={() => setFormat('post')}
            >
              <Square size={16} />
              <span>Publicación 4:5 (Feed / Muro)</span>
            </button>
          </div>

          <div className={`canvas-preview-frame ${format === 'story' ? 'ratio-story' : 'ratio-post'}`}>
            {previewUrl ? (
              <img
                src={previewUrl}
                alt={`Carta Astral Bélica de ${result.primaryConflict.country}`}
                className="generated-card-img"
              />
            ) : (
              <div className="preview-placeholder">
                <ImageIcon size={28} />
                <span>Generando tarjeta HD...</span>
              </div>
            )}
            {isGenerating && <div className="generating-badge">Renderizando HD...</div>}
          </div>
        </div>

        {/* Controles de descarga, personalización de dominio y redes sociales */}
        <div className="share-controls-column">
          <div className="domain-customizer-box">
            <label htmlFor="customSiteDomain">
              <Link2 size={15} />
              <span>Enlace impreso en la tarjeta (detecta tu dominio automáticamente o personalízalo):</span>
            </label>
            <input
              id="customSiteDomain"
              type="text"
              placeholder={getDisplayDomain()}
              value={customDomain}
              onChange={(e) => setCustomDomain(e.target.value)}
            />
          </div>

          {/* Botones principales de descarga y menú nativo */}
          <div className="primary-download-actions">
            <button type="button" className="btn-download-hd" onClick={() => triggerDownload()}>
              <Download size={19} />
              <span>
                Descargar Imagen HD ({format === 'story' ? 'Historia 1080×1920' : 'Post 1080×1350'})
              </span>
            </button>

            <button
              type="button"
              className="btn-native-share"
              onClick={async () => {
                const ok = await handleNativeShare('direct_device');
                if (!ok) triggerDownload('Imagen descargada lista para compartir en tus redes.');
              }}
            >
              <Share2 size={18} />
              <span>Compartir Imagen Directo desde mi Dispositivo</span>
            </button>
          </div>

          {/* Botones directos por red social: Historias y Publicaciones */}
          <div className="social-networks-block">
            <h4>Compartir directo en redes sociales</h4>

            <div className="social-buttons-grid">
              {/* Instagram */}
              <div className="social-group-card ig-card">
                <div className="social-brand">
                  <span className="social-dot ig-dot" />
                  <strong>Instagram</strong>
                </div>
                <div className="social-subactions">
                  <button type="button" onClick={() => handleInstagramShare('story')}>
                    Subir a Historia
                  </button>
                  <button type="button" onClick={() => handleInstagramShare('post')}>
                    Publicar en Feed
                  </button>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="social-group-card wa-card">
                <div className="social-brand">
                  <MessageCircle size={16} />
                  <strong>WhatsApp</strong>
                </div>
                <div className="social-subactions">
                  <button type="button" onClick={() => handleWhatsAppShare('chat')}>
                    Enviar por Chat <ExternalLink size={12} />
                  </button>
                  <button type="button" onClick={() => handleWhatsAppShare('story')}>
                    Para mi Estado
                  </button>
                </div>
              </div>

              {/* Facebook */}
              <div className="social-group-card fb-card">
                <div className="social-brand">
                  <span className="social-dot fb-dot" />
                  <strong>Facebook</strong>
                </div>
                <div className="social-subactions">
                  <button type="button" onClick={() => handleFacebookShare('post')}>
                    Publicar en Muro <ExternalLink size={12} />
                  </button>
                  <button type="button" onClick={() => handleFacebookShare('story')}>
                    Para Historia
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Copiar enlace directo con resultado */}
          <div className="copy-link-bar">
            <input type="text" readOnly value={shareUrl} aria-label="Enlace para compartir" />
            <button type="button" onClick={handleCopyLink}>
              {copiedLink ? <Check size={16} /> : <Copy size={16} />}
              <span>{copiedLink ? '¡Copiado!' : 'Copiar texto + link'}</span>
            </button>
          </div>

          {toastMessage && (
            <div className="share-toast" role="status">
              {toastMessage}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
