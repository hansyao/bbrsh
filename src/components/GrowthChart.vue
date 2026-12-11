<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps({
  data: { type: Array, required: true },
  benchmark: { type: Number, default: 150 },
  title: { type: String, default: '' },
  caption: { type: String, default: '' }
})

const root = ref(null)
const grown = ref(false)
let observer = null

const ticks = computed(() => {
  const step = Math.max(Math.round(props.benchmark / 3 / 5) * 5, 1)
  return [props.benchmark, props.benchmark - step, props.benchmark - step * 2, 0]
})

const bars = computed(() =>
  props.data.map((item, index) => ({
    ...item,
    height: Math.max((item.value / props.benchmark) * 100, 2),
    delay: index * 45
  }))
)

onMounted(() => {
  if (!('IntersectionObserver' in window) || !root.value) {
    grown.value = true
    return
  }
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        grown.value = true
        observer.disconnect()
      })
    },
    { threshold: 0.25 }
  )
  observer.observe(root.value)
})

onBeforeUnmount(() => {
  if (observer) observer.disconnect()
})
</script>

<template>
  <figure ref="root" class="chart">
    <figcaption class="chart__caption">
      <span class="chart__title">{{ title }}</span>
      <span v-if="caption" class="chart__hint">{{ caption }}</span>
    </figcaption>

    <div class="chart__plot" aria-hidden="true">
      <div class="chart__axis">
        <span v-for="tick in ticks" :key="tick" class="chart__tick">{{ tick }}</span>
      </div>
      <div class="chart__area">
        <ul class="chart__bars">
          <li
            v-for="bar in bars"
            :key="bar.year"
            class="chart__bar"
            :class="{ 'is-last': bar === bars[bars.length - 1] }"
          >
            <span class="chart__value">{{ bar.value }}</span>
            <span
              class="chart__col"
              :style="{
                height: grown ? `${bar.height}%` : '0%',
                transitionDelay: `${bar.delay}ms`
              }"
            ></span>
          </li>
        </ul>
        <ul class="chart__years">
          <li v-for="bar in bars" :key="`y-${bar.year}`" class="chart__year">
            {{ bar.year }}
          </li>
        </ul>
      </div>
    </div>

    <table class="sr-only">
      <caption>{{ title }}</caption>
      <thead>
        <tr>
          <th scope="col">Year</th>
          <th scope="col">Sales revenue (US$ M)</th>
        </tr>
      </thead>
      <tbody>



        <tr v-for="row in data" :key="`t-${row.year}`">
          <th scope="row">{{ row.year }}</th>
          <td>{{ row.value }}</td>
        </tr>
      </tbody>
    </table>
  </figure>
</template>

<style scoped>
.chart {
  margin: 0;
  padding: 28px 28px 22px;
  background: #fff;
  border: 1px solid var(--c-line);
}

.chart__caption {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 26px;
}

.chart__title {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--c-ink);
}

.chart__hint {
  font-size: 12px;
  color: var(--c-muted);
}

.chart__plot {
  display: grid;
  grid-template-columns: 38px minmax(0, 1fr);
  gap: 10px;
}

.chart__axis {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-end;
  height: 264px;
  padding-bottom: 1px;
}

.chart__tick {
  font-size: 11px;
  color: var(--c-muted);
  line-height: 1;
  transform: translateY(-50%);
}

.chart__tick:first-child {
  transform: none;
}

.chart__tick:last-child {
  transform: translateY(50%);
}

.chart__area {
  min-width: 0;
}

.chart__bars {
  display: flex;
  align-items: flex-end;
  gap: 6px;
  height: 264px;
  padding-bottom: 1px;
  border-bottom: 1px solid var(--c-line);
  background-image: linear-gradient(to top, var(--c-line-soft) 1px, transparent 1px);
  background-size: 100% 33.333%;
  background-position: 0 0;
}

.chart__bar {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: stretch;
  flex: 1 1 0;
  min-width: 0;
  height: 100%;
}

.chart__value {
  font-size: 11px;
  font-weight: 700;
  color: var(--c-slate);
  text-align: center;
  margin-bottom: 6px;
  font-variant-numeric: tabular-nums;
}

.chart__col {
  display: block;
  width: 100%;
  background: linear-gradient(180deg, #f7934f 0%, var(--c-orange) 100%);
  transition: height 0.9s var(--ease);
  border-radius: 1px 1px 0 0;
}

.chart__bar.is-last .chart__col {
  background: var(--c-ink);
}

.chart__years {
  display: flex;
  gap: 6px;
  margin-top: 10px;
}

.chart__year {
  flex: 1 1 0;
  min-width: 0;
  font-size: 10px;
  color: var(--c-muted);
  text-align: center;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

@media (max-width: 760px) {
  .chart {
    padding: 20px 16px 16px;
  }

  .chart__plot {
    grid-template-columns: 30px minmax(0, 1fr);
    gap: 8px;
  }

  .chart__axis,
  .chart__bars {
    height: 210px;
  }

  .chart__value {
    font-size: 9px;
    margin-bottom: 4px;
  }

  .chart__year {
    font-size: 9px;
  }

  .chart__bars,
  .chart__years {
    gap: 3px;
  }
}

@media (max-width: 560px) {
  .chart__year:nth-child(even) {
    visibility: hidden;
  }

  .chart__value {
    display: none;
  }
}
</style>
