import styles from './WorkShowcase.module.css';
import Image from 'next/image';

const showcaseImages = [
  { src: '/assets/workShowcase/footwear-sole-patent-drawing.png', alt: 'Utility patent drawing of a footwear sole in plan and perspective views' },
  { src: '/assets/workShowcase/bicycle-side-view-patent-drawing.png', alt: 'Side-view utility patent drawing of a bicycle' },
  { src: '/assets/workShowcase/bicycle-front-view-patent-drawing.png', alt: 'Front-view patent drawing of a bicycle with handlebars and front fork' },
  { src: '/assets/workShowcase/marine-craft-patent-drawing.png', alt: 'Patent drawing of a marine craft with hull and outrigger supports' },
  { src: '/assets/workShowcase/window-lock-patent-drawing.png', alt: 'Close-up patent drawing of a window frame and locking mechanism' },
  { src: '/assets/workShowcase/drawstring-shorts-patent-drawing.png', alt: 'Front-view patent drawing of drawstring shorts' },
  { src: '/assets/workShowcase/exploded-cylinder-patent-drawing.png', alt: 'Exploded-view utility patent drawing of a cylindrical device with threaded components' },
  { src: '/assets/workShowcase/folding-linkage-patent-drawing.png', alt: 'Patent drawing of repeated folding mechanical linkage assemblies' },
  { src: '/assets/workShowcase/framed-roller-assembly-patent-drawing.png', alt: 'Perspective patent drawing of a framed roller assembly with mounting brackets' },
  { src: '/assets/workShowcase/internal-drive-mechanism-patent-drawing.png', alt: 'Patent drawing of an internal drive mechanism with a pulley wheel inside a housing' },
  { src: '/assets/workShowcase/roller-frame-end-plates-patent-drawing.png', alt: 'Perspective patent drawing of a roller frame with bolted end plates' },
  { src: '/assets/workShowcase/cutaway-dual-chamber-patent-drawing.png', alt: 'Cutaway patent drawing of a dual-chamber device showing its internal components' },
];

export default function WorkShowcase() {
  return (
    <section className={styles.showcaseSection}>
      <div className={styles.container}>
        <p className={styles.label}>
          TRUSTED BY GLOBAL IP ATTORNEYS FOR PRECISION PATENT DRAWINGS
        </p>
        
        <div className={styles.marqueeContainer}>
          <div className={styles.marqueeTrack}>
            {/* First set of images */}
            {showcaseImages.map((img, index) => (
              <div key={`set1-${index}`} className={styles.imageWrapper}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={250}
                  height={250}
                  className={styles.drawingImage}
                  quality={85}
                />
              </div>
            ))}
            
            {/* Duplicate set for seamless infinite scroll */}
            {showcaseImages.map((img, index) => (
              <div key={`set2-${index}`} className={styles.imageWrapper} aria-hidden="true">
                <Image
                  src={img.src}
                  alt=""
                  width={250}
                  height={250}
                  className={styles.drawingImage}
                  quality={85}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
