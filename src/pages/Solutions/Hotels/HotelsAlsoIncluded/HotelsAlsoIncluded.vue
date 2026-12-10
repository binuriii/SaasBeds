<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import {
  heading,
  reportsBoard,
  inventory,
  hrm,
  aiReceptionist,
  mobileApp,
} from "./HotelsAlsoIncludedData.js";
import "./HotelsAlsoIncluded.css";

const root = ref(null);
const ready = ref(false);
const reduced = ref(false);
const paused = ref(false);
const hidden = ref(false);
const activeFilter = ref(reportsBoard.filters[0]);

const totalReports = reportsBoard.categories.reduce(
  (sum, cat) => sum + cat.count,
  0,
);
const maxActivity = Math.max(
  1,
  ...mobileApp.week.flatMap((day) => [day.primary, day.secondary]),
);
const chartPoints = (key) =>
  mobileApp.week.map((day, i) => [
    12 + (i * 276) / (mobileApp.week.length - 1),
    112 - (94 * day[key]) / maxActivity,
  ]);

const smoothPath = (points) =>
  points.reduce((path, [x, y], i) => {
    if (i === 0) return `M${x} ${y}`;
    const [px, py] = points[i - 1];
    const mid = (px + x) / 2;
    return `${path} C${mid} ${py} ${mid} ${y} ${x} ${y}`;
  }, "");

const primaryPoints = chartPoints("primary");
const primaryLine = smoothPath(primaryPoints);
const secondaryLine = smoothPath(chartPoints("secondary"));
const primaryArea = `${primaryLine} L288 112 L12 112 Z`;

const totalPar = inventory.stores.reduce(
  (sum, store) => sum + store.parLevel,
  0,
);
const totalStock = inventory.stores.reduce(
  (sum, store) => sum + store.inStock,
  0,
);

const filteredReports = computed(() =>
  activeFilter.value === "By category"
    ? [...reportsBoard.items].sort((a, b) =>
        a.category.localeCompare(b.category),
      )
    : reportsBoard.items,
);

const percentage = (store) =>
  Math.round((100 * store.inStock) / store.parLevel);

let observer, media;
const updatePreference = () => {
  reduced.value = media.matches;
};
const updateVisibility = () => {
  hidden.value = document.hidden;
};

onMounted(() => {
  if (!root.value) return;
  media = window.matchMedia("(prefers-reduced-motion: reduce)");
  updatePreference();
  updateVisibility();
  media.addEventListener?.("change", updatePreference);
  document.addEventListener("visibilitychange", updateVisibility);
  if (!("IntersectionObserver" in window)) return;
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        target.classList.toggle("is-visible", isIntersecting);
      });
    },
    { threshold: 0.08 },
  );
  ready.value = true;
  root.value
    .querySelectorAll("[data-hrf-reveal]")
    .forEach((el) => observer.observe(el));
});

onBeforeUnmount(() => {
  observer?.disconnect();
  media?.removeEventListener?.("change", updatePreference);
  document.removeEventListener("visibilitychange", updateVisibility);
});
</script>

<template>
  <section class="hrf-section section" aria-labelledby="hotels-also-title">
    <div class="container">
      <div
        ref="root"
        class="hrf hrf-house hrf-refined"
        :class="{
          'hrf--animated': ready && !reduced,
          'hrf--paused': paused || hidden,
        }"
      >
        <header class="hrf__heading" data-hrf-reveal>
          <h2 id="hotels-also-title">{{ heading.title }}</h2>
          <p class="lead">{{ heading.description }}</p>
        </header>

        <div class="hrf__grid">
          <!-- 01 — Black 27 Reports board -->
          <article class="hrf-card hrf-team" data-hrf-reveal>
            <div class="hrf-card__head">
              <div>
                <h3>{{ reportsBoard.title }}</h3>
                <p>{{ reportsBoard.description }}</p>
              </div>
              <span class="hrf-board-pill"><i></i> Report suite</span>
            </div>

            <div
              class="hrf-team__filters"
              role="group"
              aria-label="Example reports board view"
            >
              <button
                v-for="filter in reportsBoard.filters"
                :key="filter"
                type="button"
                :aria-pressed="activeFilter === filter"
                :class="{ 'is-active': activeFilter === filter }"
                @click="activeFilter = filter"
              >
                {{ filter }}
              </button>
            </div>

            <div class="hrf-team__summary">
              <div>
                <strong>{{ totalReports }}</strong>
                <small>Built-in reports</small>
              </div>
              <span>{{ reportsBoard.categories.length }} categories</span>
            </div>

            <div class="hrf-team__people">
              <div
                v-for="(item, i) in filteredReports"
                :key="item.code"
                class="hrf-person hrf-enter"
                :style="{ '--i': i }"
              >
                <span
                  class="hrf-person__avatar"
                  :class="`hrf-tone--${item.tone}`"
                  >{{ item.code }}</span
                >
                <div class="hrf-person__copy">
                  <strong>{{ item.name }}</strong>
                  <small>{{
                    activeFilter === "Exportable"
                      ? "CSV & PDF ready"
                      : item.category
                  }}</small>
                </div>
                <svg
                  class="hrf-person__check"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.7"
                  aria-hidden="true"
                >
                  <path
                    d="m6 12 4 4 8-8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>

            <div
              class="hrf-team__distribution"
              aria-label="Example report category breakdown"
            >
              <span
                v-for="(cat, i) in reportsBoard.categories"
                :key="cat.name"
                :class="`hrf-tone--${cat.tone}`"
                :style="{ '--share': cat.count / totalReports, '--i': i }"
              ></span>
            </div>

            <div class="hrf-team__legend">
              <span v-for="cat in reportsBoard.categories" :key="cat.name">
                <i :class="`hrf-tone--${cat.tone}`"></i>{{ cat.name }}
                <b>{{ cat.count }}</b>
              </span>
            </div>
          </article>

          <!-- 02 — Light blue Inventory & procurement progress card -->
          <article class="hrf-card hrf-attendance" data-hrf-reveal>
            <div class="hrf-card__head">
              <div>
                <h3>{{ inventory.title }}</h3>
                <p>{{ inventory.description }}</p>
              </div>
            </div>

            <div class="hrf-attendance__summary hrf-enter">
              <div>
                <strong
                  >{{ totalStock }}<small> / {{ totalPar }}</small></strong
                >
                <span>Par-level items stocked across stores</span>
              </div>
              <div
                class="hrf-attendance__ring"
                role="img"
                :aria-label="`${Math.round((totalStock / totalPar) * 100)}% stocked`"
              >
                <svg viewBox="0 0 80 80" aria-hidden="true">
                  <circle
                    cx="40"
                    cy="40"
                    r="33"
                    fill="none"
                    stroke="#b5dce8"
                    stroke-width="6"
                  />
                  <circle
                    class="hrf-attendance__progress"
                    cx="40"
                    cy="40"
                    r="33"
                    pathLength="100"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="6"
                    stroke-linecap="round"
                    :style="{ '--progress': (totalStock / totalPar) * 100 }"
                    transform="rotate(-90 40 40)"
                  />
                </svg>
                <strong
                  >{{ Math.round((totalStock / totalPar) * 100) }}%</strong
                >
              </div>
            </div>

            <div class="hrf-shifts">
              <div
                v-for="(store, i) in inventory.stores"
                :key="store.label"
                class="hrf-shift hrf-enter"
                :style="{ '--i': i }"
              >
                <div class="hrf-shift__top">
                  <span
                    class="hrf-shift__avatar"
                    :class="`hrf-tone--${store.tone}`"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.7"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path
                        d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"
                      />
                      <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
                    </svg>
                  </span>
                  <div class="hrf-shift__label">
                    <strong>{{ store.label }}</strong>
                    <small
                      >{{ store.inStock }} / {{ store.parLevel }} stocked ·
                      {{ store.detail }}</small
                    >
                  </div>
                  <strong class="hrf-shift__percent"
                    >{{ percentage(store) }}%</strong
                  >
                </div>
                <div
                  class="hrf-shift__track"
                  role="progressbar"
                  :aria-label="`${store.label} stock level`"
                  :aria-valuenow="percentage(store)"
                  aria-valuemin="0"
                  aria-valuemax="100"
                >
                  <span
                    :style="{ '--progress': `${percentage(store)}%`, '--i': i }"
                  ></span>
                </div>
              </div>
            </div>

            <div class="hrf-tags">
              <span v-for="(tag, i) in inventory.tags" :key="tag">
                <i v-if="i === 0"></i>{{ tag }}
              </span>
            </div>
          </article>

          <!-- 03 — Pink connected HRM timeline -->
          <article class="hrf-card hrf-payroll" data-hrf-reveal>
            <div class="hrf-card__head">
              <div>
                <h3>{{ hrm.title }}</h3>
                <p>{{ hrm.description }}</p>
              </div>
            </div>

            <div class="hrf-payroll__steps">
              <span class="hrf-payroll__connector" aria-hidden="true"></span>
              <div
                v-for="(step, i) in hrm.steps"
                :key="step.number"
                class="hrf-payroll__step hrf-enter"
                :style="{ '--i': i }"
              >
                <span
                  class="hrf-payroll__number"
                  :class="`hrf-tone--${step.tone}`"
                >
                  <svg
                    v-if="i === 0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.7"
                    aria-hidden="true"
                  >
                    <circle cx="9" cy="8" r="3.5" />
                    <path
                      d="M3 19a6 6 0 0 1 12 0M16 7a3 3 0 0 1 0 6m5 6a5 5 0 0 0-4-4.9"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <svg
                    v-else-if="i === 1"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    aria-hidden="true"
                  >
                    <path
                      d="m5 12 5 5 9-10"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <svg
                    v-else
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.7"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </span>
                <div class="hrf-payroll__label">
                  <strong>{{ step.label }}</strong>
                  <small>{{ step.detail }}</small>
                </div>
                <small class="hrf-payroll__status">{{ step.status }}</small>
              </div>
            </div>
          </article>

          <!-- 04 — Lime AI Receptionist orbit -->
          <article class="hrf-card hrf-access" data-hrf-reveal>
            <div class="hrf-card__head">
              <div>
                <h3>{{ aiReceptionist.title }}</h3>
                <p>{{ aiReceptionist.description }}</p>
              </div>
            </div>

            <div class="hrf-access__visual" aria-hidden="true">
              <svg viewBox="0 0 280 210" class="hrf-orbit-svg">
                <g transform="translate(140 103)">
                  <circle
                    r="79"
                    fill="none"
                    stroke="#111"
                    stroke-opacity=".21"
                    stroke-dasharray="3 4"
                    stroke-width="1.4"
                  />
                  <g class="hrf-orbit">
                    <circle r="79" fill="none" stroke="transparent" />
                    <circle cx="0" cy="-79" r="6" fill="#163c94" />
                    <circle cx="0" cy="79" r="4.5" fill="#fff" />
                  </g>
                </g>
              </svg>
              <div class="hrf-access__tile">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M21 12a8.5 8.5 0 0 1-12.5 7.5L4 21l1.5-4.5A8.5 8.5 0 1 1 21 12Z"
                  />
                  <path d="M9.5 11.5h.01M12.5 11.5h.01M15.5 11.5h.01" />
                </svg>
                <strong>{{ aiReceptionist.tileValue }}</strong>
                <small>{{ aiReceptionist.tileLabel }}</small>
              </div>
              <span class="hrf-access__bubble">{{
                aiReceptionist.primaryBubble
              }}</span>
              <span class="hrf-access__bubble hrf-access__bubble--secondary">{{
                aiReceptionist.secondaryBubble
              }}</span>
            </div>

            <ul class="hrf-access__legend">
              <li
                v-for="(label, i) in aiReceptionist.labels"
                :key="label"
                class="hrf-enter"
                :style="{ '--i': i }"
              >
                <i :class="`hrf-access__dot--${i}`"></i>{{ label }}
              </li>
            </ul>
          </article>

          <!-- 05 — Mint Mobile App activity trend -->
          <article class="hrf-card hrf-reports" data-hrf-reveal>
            <div class="hrf-card__head">
              <div>
                <h3>{{ mobileApp.title }}</h3>
                <p>{{ mobileApp.description }}</p>
              </div>
            </div>

            <div class="hrf-report__metrics">
              <div
                v-for="(metric, i) in mobileApp.metrics"
                :key="metric.label"
                class="hrf-enter"
                :style="{ '--i': i }"
              >
                <small>{{ metric.label }}</small>
                <strong>{{ metric.value }}</strong>
              </div>
            </div>

            <div
              class="hrf-chart"
              role="img"
              :aria-label="`Example weekly mobile activity: ${mobileApp.week.map((d) => `${d.label}: ${d.primary} updates, ${d.secondary} alerts`).join('; ')}`"
            >
              <svg
                class="hrf-report__line-chart"
                viewBox="0 0 300 136"
                aria-hidden="true"
              >
                <path
                  v-for="y in [18, 49, 80, 112]"
                  :key="y"
                  :d="`M12 ${y} H288`"
                  fill="none"
                  stroke="#153c94"
                  stroke-opacity=".12"
                  stroke-dasharray="3 4"
                />
                <path
                  class="hrf-report__area"
                  :d="primaryArea"
                  fill="#163c94"
                  fill-opacity=".08"
                />
                <path
                  class="hrf-report__line hrf-report__line--away"
                  :d="secondaryLine"
                  pathLength="1"
                  fill="none"
                  stroke="#567b62"
                  stroke-width="2.5"
                  stroke-linecap="round"
                />
                <path
                  class="hrf-report__line"
                  :d="primaryLine"
                  pathLength="1"
                  fill="none"
                  stroke="#163c94"
                  stroke-width="3"
                  stroke-linecap="round"
                />
                <circle
                  v-for="([x, y], i) in primaryPoints"
                  :key="i"
                  class="hrf-report__point"
                  :cx="x"
                  :cy="y"
                  r="3.5"
                  fill="#163c94"
                  stroke="#d1f9d6"
                  stroke-width="1.5"
                  :style="{ '--i': i }"
                />
                <text
                  v-for="(day, i) in mobileApp.week"
                  :key="day.label"
                  :x="12 + (i * 276) / (mobileApp.week.length - 1)"
                  y="130"
                  font-size="9"
                  text-anchor="middle"
                  fill="#293a2c"
                >
                  {{ day.label }}
                </text>
              </svg>
            </div>

            <div class="hrf-report__legend">
              <span><i></i>Mobile updates</span>
              <span><i></i>Live alerts</span>
            </div>
          </article>
        </div>

        <div class="hrf__footer">
          <p class="hrf-demo-note">
            Illustrative dashboard · Sample figures and statuses only
          </p>
          <button
            v-if="ready && !reduced"
            type="button"
            class="hrf-motion-toggle"
            :aria-pressed="paused"
            @click="paused = !paused"
          >
            {{ paused ? "Resume motion" : "Pause motion" }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
