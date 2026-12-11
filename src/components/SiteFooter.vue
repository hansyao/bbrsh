<script setup>
import { brand, contact, footer, nav, ui } from '../data/content'
import { asset } from '../data/assets'
import { t } from '../i18n'

const year = new Date().getFullYear()
const email = contact.rows.find((row) => row.href && row.href.startsWith('mailto'))
const phone = contact.rows.find((row) => row.href && row.href.startsWith('tel:'))
const address = contact.rows.find((row) => !row.href)
const site = contact.rows.find((row) => row.href && row.href.startsWith('http'))
</script>

<template>
  <footer class="footer">
    <div class="container footer__inner">
      <div class="footer__brand">
        <div class="footer__logo">
          <img :src="asset(brand.mark)" alt="" width="34" height="34" />
          <span>{{ brand.name }}</span>
        </div>
        <p class="footer__blurb">{{ t(footer.blurb) }}</p>
      </div>

      <nav class="footer__col" :aria-label="t(ui.footerNavLabel)">
        <p class="footer__label">{{ t(footer.navLabel) }}</p>
        <ul class="footer__list">
          <li v-for="item in nav" :key="item.id">
            <a class="footer__link" :href="`#${item.id}`">{{ t(item.label) }}</a>
          </li>
        </ul>
      </nav>

      <div class="footer__col">
        <p class="footer__label">{{ t(footer.contactLabel) }}</p>
        <ul class="footer__list">
          <li v-if="address">{{ t(address.value) }}</li>
          <li v-if="phone">
            <a class="footer__link" :href="phone.href">{{ phone.value }}</a>
          </li>
          <li v-if="email">
            <a class="footer__link" :href="email.href">{{ email.value }}</a>
          </li>
          <li v-if="site">
            <a class="footer__link" :href="site.href" target="_blank" rel="noopener">
              {{ site.value }}
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="container footer__bottom">
      <p>© {{ year }} {{ t(brand.legal) }}. {{ t(footer.rights) }}</p>
      <p class="footer__note">{{ t(footer.note) }}</p>
    </div>
  </footer>
</template>


<style scoped>
.footer {
  background: var(--c-ink);
  color: #a8b1ba;
  padding-top: 64px;
}

.footer__inner {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 0.7fr) minmax(0, 1fr);
  gap: 48px;
  padding-bottom: 48px;
}

.footer__logo {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #fff;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.16em;
}

.footer__logo img {
  width: 34px;
  height: 34px;
  object-fit: contain;
}

.footer__blurb {
  margin-top: 18px;
  max-width: 46ch;
  font-size: 13px;
  line-height: 1.75;
  color: #96a0aa;
}

.footer__label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #7c858e;
}

.footer__list {
  display: grid;
  gap: 9px;
  margin-top: 16px;
  font-size: 13px;
  line-height: 1.6;
}

.footer__link {
  color: #c9cfd6;
  transition: color 0.2s var(--ease);
}

.footer__link:hover {
  color: var(--c-orange);
}

.footer__bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 24px;
  padding-block: 20px 28px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 12px;
  color: #7c858e;
}

.footer__note {
  color: #67707a;
}

@media (max-width: 900px) {
  .footer__inner {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 36px;
  }

  .footer__brand {
    grid-column: span 2;
  }
}

@media (max-width: 560px) {
  .footer {
    padding-top: 48px;
  }

  .footer__inner {
    grid-template-columns: minmax(0, 1fr);
  }

  .footer__brand {
    grid-column: auto;
  }
}
</style>
