import { products } from '../data/projects'
import type { Product } from '../types'
import { useReveal } from '../hooks/useReveal'
import { SectionHead } from './ui/SectionHead'

/** A follow-up conversation, sketched as chat bubbles. Decorative. */
function ChatVisual() {
  return (
    <div className="pv pv--chat" aria-hidden="true">
      <div className="pv__phone pv__phone--chat">
        <span className="pv__bar">Today · 3 due</span>
        <span className="pv__bubble pv__bubble--in">Ravi · ₹12,000 pending</span>
        <span className="pv__bubble pv__bubble--out">నమస్తే రవి గారు 🙏</span>
        <span className="pv__bubble pv__bubble--in pv__bubble--short">Quoted · call Fri</span>
        <span className="pv__mic">🎙</span>
      </div>
    </div>
  )
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const ref = useReveal<HTMLElement>()

  return (
    <article className="product reveal" ref={ref} aria-labelledby={`${product.id}-name`}>
      <div className="product__visual">{product.image ? (
          <figure className="browser">
            <span className="browser__bar" aria-hidden="true">
              <i /><i /><i />
              <span className="browser__url">{product.siteLabel}</span>
            </span>
            <picture>
              <source srcSet={product.image.webp} type="image/webp" />
              <img
                className="browser__shot"
                src={product.image.jpg}
                alt={product.image.alt}
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
              />
            </picture>
          </figure>
        ) : (
          <ChatVisual />
        )}</div>

      <div className="product__body">
        <p className="product__meta">
          <span className="product__num tnum" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="label">{product.category}</span>
        </p>
        <h3 className="product__name" id={`${product.id}-name`}>
          {product.name}
        </h3>
        <p className="product__tagline">{product.tagline}</p>
        <p className="prose product__blurb">{product.blurb}</p>

        <ul className="service__list product__list">
          {product.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <ul className="tag-list product__tech">
          {product.tech.map((item) => (
            <li className="tag" key={item}>
              {item}
            </li>
          ))}
        </ul>

        <div className="product__foot">
          <p className="product__status">
            <span className="product__dot" aria-hidden="true" />
            {product.status}
          </p>
          {product.site ? (
            <a className="link" href={product.site} target="_blank" rel="noreferrer noopener">
              Visit {product.siteLabel}
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}

/** Products I founded — the "founder" half of the page, after the client work. */
export function Products() {
  return (
    <section className="section products-section" id="products">
      <div className="page">
        <SectionHead
          lead="Products I"
          trail="Founded"
          aside={
            <a className="link" href="#contact">
              Build yours with me
            </a>
          }
        >
          Besides client work, I co-founded PV Colab and build products of our own. Each one starts
          from a real problem I saw in small Indian businesses — and each is built the same way I
          would build yours.
        </SectionHead>

        <div className="products">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
