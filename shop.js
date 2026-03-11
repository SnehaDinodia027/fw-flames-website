// ===========================
// FW FLAMES SHOP PAGE
// Data-driven product grid
// ===========================

document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "919650585679";

  /**
   * Add new candles by duplicating an object below.
   * Required fields: name, fragrance, price, imageSrc, categories[]
   * Optional fields: salePrice, badgeLabel, badgeType ("sale" | "best-seller")
   */
  const PRODUCTS = [
    {
      name: "Pearl Wax Jar Candle",
      fragrance: "Amber Vanilla",
      price: 1280,
      imageSrc:
        "images/Pearl_Wax.png",
      categories: ["featured", "best-sellers"],
      badgeLabel: "Best Seller",
      badgeType: "best-seller",
    },
    {
      name: "Scented Jar Candle",
      fragrance: "Cashmere Blossom",
      price: 1080,
      imageSrc:
        "images/Handmade_soy_wax_candle__scented_candle_gift__jar_candle__home_decor_candle__gift_candle___eco_friendly_candle__natural_candle-65181f94-224d-4c8e-a799-9a78e46bf1f3.png",
      categories: ["featured"],
    },
    {
      name: "Rose Petal Jar Candle",
      fragrance: "Rose & Vanilla",
      price: 1499,
      imageSrc: "images/rose-petal-jar.png",
      categories: ["featured"],
    },
    {
      name: "Daisy Candle",
      fragrance: "White Gardenia",
      price: 980,
      salePrice: 784,
      imageSrc: "images/Daisy.png",
      categories: ["featured"],
      badgeLabel: "Sale",
      badgeType: "sale",
    },
    {
      name: "Bouquet Pillar Candle",
      fragrance: "Soft Florals",
      price: 1890,
      imageSrc:
        "images/Flower_Bouquet_Candle__Sculptural_Flower_Pillar_Candle__House_Warming_Gift__Custom_Color_Scent__Aesthetic_Soy_Wax_Pillar_Candle_Gift_For_Her-7d034ada-60ad-4dd4-ad8b-91f9ee9bdf81.png",
      categories: ["best-sellers"],
      badgeLabel: "Best Seller",
      badgeType: "best-seller",
    },
    {
      name: "Mini Teddy Candle",
      fragrance: "Vanilla Marshmallow",
      price: 890,
      imageSrc: "images/teddy.png",
      categories: ["featured"],
    },
    {
      name: "Swirl Pillar Candle",
      fragrance: "Coconut Sandalwood",
      price: 999,
      salePrice: 799,
      imageSrc:
        "images/Swirl_Candle___Swirl_Collection___Home_Decor___Handmade___Soy_Wax_Candle___Birthday_Gift___Gift_for_Her-c247ad30-5f11-41a9-bbca-26d0a6b80b4c.png",
      categories: ["best-sellers"],
      badgeLabel: "Sale",
      badgeType: "sale",
    },
    {
      name: "Bubble Candle",
      fragrance: "Coconut Sandalwood",
      price: 999,
      imageSrc: "images/Swirl_Candle.png",
      categories: ["featured"],
    },
  ];

  const gridEl = document.getElementById("shop-product-grid");
  const filterBtns = document.querySelectorAll(".shop-filter-btn");
  const yearEl = document.getElementById("year");

  const formatINR = (value) => `₹${Number(value).toLocaleString("en-IN")}`;
  const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (ch) => {
      const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
      return map[ch] || ch;
    });

  const buildWhatsappHref = ({ name, fragrance }) => {
    const message = `Hi! I would like to order ${name} (${fragrance}).`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  const productCardHtml = (p) => {
    const categories = ["all", ...(p.categories || [])].join(" ");
    const badgeLabel = p.badgeLabel ? escapeHtml(p.badgeLabel) : "";
    const badgeClass =
      p.badgeType === "sale"
        ? "shop-product-badge badge-sale"
        : p.badgeType === "best-seller"
          ? "shop-product-badge"
          : "shop-product-badge";

    const priceHtml =
      typeof p.salePrice === "number"
        ? `<span class="price-original">${escapeHtml(formatINR(p.price))}</span>
           <span class="price-current">${escapeHtml(formatINR(p.salePrice))}</span>`
        : `<span class="price-current">${escapeHtml(formatINR(p.price))}</span>`;

    return `
      <article class="shop-product-card" data-category="${escapeHtml(categories)}" data-aos="fade-up">
        <div class="shop-product-image">
          <img src="${escapeHtml(p.imageSrc)}" alt="${escapeHtml(p.name)}">
          ${badgeLabel ? `<span class="${badgeClass}">${badgeLabel}</span>` : ""}
        </div>
        <div class="shop-product-body">
          <h3>${escapeHtml(p.name)}</h3>
          <p class="shop-product-fragrance">Fragrance: ${escapeHtml(p.fragrance)}</p>
          <div class="shop-product-price">
            ${priceHtml}
          </div>
          <a href="${escapeHtml(buildWhatsappHref(p))}" class="btn shop-whatsapp-btn" target="_blank" rel="noopener noreferrer">
            <i class="fa-brands fa-whatsapp"></i> Order on WhatsApp
          </a>
        </div>
      </article>
    `;
  };

  const renderGrid = (filter) => {
    if (!gridEl) return;

    const normalized = filter || "all";
    const visible = PRODUCTS.filter((p) => normalized === "all" || (p.categories || []).includes(normalized));
    gridEl.innerHTML = visible.map(productCardHtml).join("");
  };

  // Initial render
  renderGrid("all");

  // Category filter buttons
  if (filterBtns.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter") || "all";
        filterBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        renderGrid(filter);
      });
    });
  }

  // Update footer year
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
