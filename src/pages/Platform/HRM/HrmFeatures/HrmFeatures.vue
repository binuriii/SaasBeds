<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { heading, employees, attendance, payroll, roles, reports } from './HrmFeaturesData.js'
import './HrmFeatures.css'

const root = ref(null)
const ready = ref(false)
const reduced = ref(false)
const paused = ref(false)
const hidden = ref(false)
const activeFilter = ref('All staff')
const totalStaff = employees.departments.reduce((sum, dept) => sum + dept.count, 0)
const maxReport = Math.max(1, ...reports.week.flatMap(day => [day.duty, day.away]))
const reportPoints = key => reports.week.map((day, i) => [12 + i * 276 / (reports.week.length - 1), 112 - 94 * day[key] / maxReport])
const smoothPath = points => points.reduce((path, [x, y], i) => {
  if (i === 0) return `M${x} ${y}`
  const [px, py] = points[i - 1]
  const mid = (px + x) / 2
  return `${path} C${mid} ${py} ${mid} ${y} ${x} ${y}`
}, '')
const dutyPoints = reportPoints('duty')
const dutyLine = smoothPath(dutyPoints)
const awayLine = smoothPath(reportPoints('away'))
const dutyArea = `${dutyLine} L288 112 L12 112 Z`
const scheduledStaff = attendance.shifts.reduce((sum, shift) => sum + shift.scheduled, 0)
const dutyStaff = attendance.shifts.reduce((sum, shift) => sum + shift.onDuty, 0)
const filteredPeople = computed(() => activeFilter.value === 'Departments'
  ? [...employees.people].sort((a, b) => a.department.localeCompare(b.department))
  : employees.people)
const percentage = shift => Math.round(100 * shift.onDuty / shift.scheduled)
let observer, media
const updatePreference = () => { reduced.value = media.matches }
const updateVisibility = () => { hidden.value = document.hidden }

onMounted(() => {
  if (!root.value) return
  media = window.matchMedia('(prefers-reduced-motion: reduce)')
  updatePreference()
  updateVisibility()
  media.addEventListener?.('change', updatePreference)
  document.addEventListener('visibilitychange', updateVisibility)
  if (!('IntersectionObserver' in window)) return
  observer = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      target.classList.toggle('is-visible', isIntersecting)
    })
  }, { threshold: 0.08 })
  ready.value = true
  root.value.querySelectorAll('[data-hrf-reveal]').forEach(el => observer.observe(el))
})
onBeforeUnmount(() => {
  observer?.disconnect()
  media?.removeEventListener?.('change', updatePreference)
  document.removeEventListener('visibilitychange', updateVisibility)
})
</script>

<template>
  <section class="hrf-section section" aria-labelledby="hrf-title">
    <div class="container">
      <div ref="root" class="hrf hrf-house hrf-refined" :class="{ 'hrf--animated': ready && !reduced, 'hrf--paused': paused || hidden }">
        <header class="hrf__heading" data-hrf-reveal>
          <h2 id="hrf-title">{{ heading.title }}</h2>
          <p class="lead">{{ heading.description }}</p>
        </header>
        <div class="hrf__grid">
          <!-- 01 — Black employee board -->
          <article class="hrf-card hrf-team" data-hrf-reveal>
            <div class="hrf-card__head">
              <div><h3>{{ employees.title }}</h3><p>{{ employees.description }}</p></div>
              <span class="hrf-board-pill"><i></i> Staff board</span>
            </div>
            <div class="hrf-team__filters" role="group" aria-label="Example employee board view">
              <button v-for="filter in employees.filters" :key="filter" type="button" :aria-pressed="activeFilter === filter" :class="{ 'is-active': activeFilter === filter }" @click="activeFilter = filter">{{ filter }}</button>
            </div>
            <div class="hrf-team__summary">
              <div><strong>{{ totalStaff }}</strong><small>Sample employees</small></div>
              <span>{{ employees.departments.length }} departments</span>
            </div>
            <div class="hrf-team__people">
              <div v-for="(person, i) in filteredPeople" :key="person.initials" class="hrf-person hrf-enter" :style="{ '--i': i }">
                <span class="hrf-person__avatar" :class="`hrf-tone--${person.tone}`">{{ person.initials }}</span>
                <div class="hrf-person__copy"><strong>{{ person.name }}</strong><small>{{ activeFilter === 'Documents' ? 'Documents on file' : person.department }}</small></div>
                <svg class="hrf-person__check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m6 12 4 4 8-8" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </div>
            </div>
            <div class="hrf-team__distribution" aria-label="Example department distribution">
              <span v-for="(dept, i) in employees.departments" :key="dept.name" :class="`hrf-tone--${dept.tone}`" :style="{ '--share': dept.count / totalStaff, '--i': i }"></span>
            </div>
            <div class="hrf-team__legend">
              <span v-for="dept in employees.departments" :key="dept.name"><i :class="`hrf-tone--${dept.tone}`"></i>{{ dept.name }} <b>{{ dept.count }}</b></span>
            </div>
          </article>

          <!-- 02 — Light blue assignment-style progress cards -->
          <article class="hrf-card hrf-attendance" data-hrf-reveal>
            <div class="hrf-card__head"><div><h3>{{ attendance.title }}</h3><p>{{ attendance.description }}</p></div></div>
            <div class="hrf-attendance__summary hrf-enter">
              <div><strong>{{ dutyStaff }}<small> / {{ scheduledStaff }}</small></strong><span>Staff on duty across shifts</span></div>
              <div class="hrf-attendance__ring" role="img" :aria-label="`${Math.round(dutyStaff / scheduledStaff * 100)}% on duty`">
                <svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="33" fill="none" stroke="#b5dce8" stroke-width="6"/><circle class="hrf-attendance__progress" cx="40" cy="40" r="33" pathLength="100" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" :style="{ '--progress': dutyStaff / scheduledStaff * 100 }" transform="rotate(-90 40 40)"/></svg>
                <strong>{{ Math.round(dutyStaff / scheduledStaff * 100) }}%</strong>
              </div>
            </div>
            <div class="hrf-shifts">
              <div v-for="(shift, i) in attendance.shifts" :key="shift.label" class="hrf-shift hrf-enter" :style="{ '--i': i }">
                <div class="hrf-shift__top">
                  <span class="hrf-shift__avatar" :class="`hrf-tone--${shift.tone}`"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span>
                  <div class="hrf-shift__label"><strong>{{ shift.label }}</strong><small>{{ shift.onDuty }} / {{ shift.scheduled }} on duty · {{ shift.time }}</small></div>
                  <strong class="hrf-shift__percent">{{ percentage(shift) }}%</strong>
                </div>
                <div class="hrf-shift__track" role="progressbar" :aria-label="`${shift.label} on duty`" :aria-valuenow="percentage(shift)" aria-valuemin="0" aria-valuemax="100"><span :style="{ '--progress': `${percentage(shift)}%`, '--i': i }"></span></div>
              </div>
            </div>
            <div class="hrf-tags"><span v-for="(tag, i) in attendance.tags" :key="tag"><i v-if="i === 0"></i>{{ tag }}</span></div>
          </article>

          <!-- 03 — Pink connected payroll timeline -->
          <article class="hrf-card hrf-payroll" data-hrf-reveal>
            <div class="hrf-card__head"><div><h3>{{ payroll.title }}</h3><p>{{ payroll.description }}</p></div></div>
            <div class="hrf-payroll__steps">
              <span class="hrf-payroll__connector" aria-hidden="true"></span>
              <div v-for="(step, i) in payroll.steps" :key="step.number" class="hrf-payroll__step hrf-enter" :style="{ '--i': i }">
                <span class="hrf-payroll__number" :class="`hrf-tone--${step.tone}`"><svg v-if="i === 0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m5 12 5 5 9-10" stroke-linecap="round" stroke-linejoin="round"/></svg><svg v-else-if="i === 1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18m-14 5h4" stroke-linecap="round"/></svg><svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
                <div class="hrf-payroll__label"><strong>{{ step.label }}</strong><small>{{ step.detail }}</small></div>
                <small class="hrf-payroll__status">{{ step.status }}</small>
              </div>
            </div>
          </article>

          <!-- 04 — Lime security orbit -->
          <article class="hrf-card hrf-access" data-hrf-reveal>
            <div class="hrf-card__head"><div><h3>{{ roles.title }}</h3><p>{{ roles.description }}</p></div></div>
            <div class="hrf-access__visual" aria-hidden="true">
              <svg viewBox="0 0 280 210" class="hrf-orbit-svg">
                <g transform="translate(140 103)">
                  <circle r="79" fill="none" stroke="#111" stroke-opacity=".21" stroke-dasharray="3 4" stroke-width="1.4"/>
                  <g class="hrf-orbit"><circle r="79" fill="none" stroke="transparent"/><circle cx="0" cy="-79" r="6" fill="#163c94"/><circle cx="0" cy="79" r="4.5" fill="#fff"/></g>
                </g>
              </svg>
              <div class="hrf-access__tile">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 20 6v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z"/><path d="m9 12 2 2 4-4"/></svg>
                <strong>2</strong><small>Example roles</small>
              </div>
              <span class="hrf-access__bubble">Access control</span>
              <span class="hrf-access__bubble hrf-access__bubble--secondary">Permissions</span>
            </div>
            <ul class="hrf-access__legend"><li v-for="(label, i) in roles.labels" :key="label" class="hrf-enter" :style="{ '--i': i }"><i :class="`hrf-access__dot--${i}`"></i>{{ label }}</li></ul>
          </article>

          <!-- 05 — Mint workforce trend -->
          <article class="hrf-card hrf-reports" data-hrf-reveal>
            <div class="hrf-card__head"><div><h3>{{ reports.title }}</h3><p>{{ reports.description }}</p></div></div>
            <div class="hrf-report__metrics">
              <div v-for="(metric, i) in reports.metrics" :key="metric.label" class="hrf-enter" :style="{ '--i': i }"><small>{{ metric.label }}</small><strong>{{ metric.value }}</strong></div>
            </div>
            <div class="hrf-chart" role="img" :aria-label="`Example weekly attendance: ${reports.week.map(d => `${d.label}: ${d.duty} on duty, ${d.away} away`).join('; ')}`">
              <svg class="hrf-report__line-chart" viewBox="0 0 300 136" aria-hidden="true">
                <path v-for="y in [18,49,80,112]" :key="y" :d="`M12 ${y} H288`" fill="none" stroke="#153c94" stroke-opacity=".12" stroke-dasharray="3 4"/>
                <path class="hrf-report__area" :d="dutyArea" fill="#163c94" fill-opacity=".08"/>
                <path class="hrf-report__line hrf-report__line--away" :d="awayLine" pathLength="1" fill="none" stroke="#567b62" stroke-width="2.5" stroke-linecap="round"/>
                <path class="hrf-report__line" :d="dutyLine" pathLength="1" fill="none" stroke="#163c94" stroke-width="3" stroke-linecap="round"/>
                <circle v-for="([x,y], i) in dutyPoints" :key="i" class="hrf-report__point" :cx="x" :cy="y" r="3.5" fill="#163c94" stroke="#d1f9d6" stroke-width="1.5" :style="{ '--i': i }"/>
                <text v-for="(day,i) in reports.week" :key="day.label" :x="12 + i * 276 / (reports.week.length - 1)" y="130" font-size="9" text-anchor="middle" fill="#293a2c">{{ day.label }}</text>
              </svg>
            </div>
            <div class="hrf-report__legend"><span><i></i>On duty</span><span><i></i>Away</span></div>
          </article>
        </div>
        <div class="hrf__footer"><p class="hrf-demo-note">Illustrative dashboard · Sample names, figures and statuses</p><button v-if="ready && !reduced" type="button" class="hrf-motion-toggle" :aria-pressed="paused" @click="paused = !paused">{{ paused ? 'Resume motion' : 'Pause motion' }}</button></div>
      </div>
    </div>
  </section>
</template>
