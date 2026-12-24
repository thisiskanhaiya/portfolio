<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { learningSkills, profile, skills } from './data/profile'
import { projects } from './data/projects'

const navigation = [
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'BFSI', href: '#bfsi' },
  { label: 'Projects', href: '#projects' },
  { label: 'More', href: '#more' },
  { label: 'Contact', href: '#contact' },
]

const menuOpen = ref(false)
const assetBase = import.meta.env.BASE_URL

function closeMenu() {
  menuOpen.value = false
}

function handleEscape(event: KeyboardEvent) {
  if (event.key === 'Escape') closeMenu()
}

onMounted(() => window.addEventListener('keydown', handleEscape))
onUnmounted(() => window.removeEventListener('keydown', handleEscape))
</script>

<template>
  <header class="site-header">
    <nav class="nav shell" aria-label="Main navigation">
      <a class="wordmark" href="#home" aria-label="Kanhaiya Gawade, home" @click="closeMenu">
        <img :src="`${assetBase}site-logo.jpg`" alt="" />
      </a>
      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="primary-links"
        :aria-label="menuOpen ? 'Close navigation menu' : 'Open navigation menu'"
        @click="menuOpen = !menuOpen"
      >
        <span></span>
        <span></span>
      </button>
      <div id="primary-links" class="nav-links" :class="{ 'is-open': menuOpen }">
        <a v-for="item in navigation" :key="item.href" :href="item.href" @click="closeMenu">
          {{ item.label }}
        </a>
        <a class="nav-cta" href="#contact" @click="closeMenu">Say hello <span aria-hidden="true">↗</span></a>
      </div>
    </nav>
  </header>

  <main>
    <section id="home" class="hero shell" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="eyebrow hello">Hey Recruiters <span aria-hidden="true">👋</span></p>
        <h1 id="hero-title">{{ profile.name }}<span class="period">.</span></h1>
        <p class="hero-headline">
          {{ profile.headline }}
          <svg class="headline-underline" viewBox="0 0 360 15" aria-hidden="true">
            <path d="M4 10C80 2 194 3 356 8" />
          </svg>
        </p>
        <p class="hero-role">{{ profile.role }}</p>
        <p class="hero-intro">{{ profile.introduction }}</p>
        <div class="hero-actions">
          <a class="button button-primary" href="#experience">Explore my work <span aria-hidden="true">↓</span></a>
          <a class="text-link" :href="`${assetBase}resume.pdf`" download>
            Download resume <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div class="hero-note">
          <svg viewBox="0 0 67 39" aria-hidden="true"><path d="M3 32C23 5 41 2 62 8m0 0-12-5m12 5-7 11" /></svg>
          <span>Quality with a developer's mindset</span>
        </div>
      </div>
      <div class="hero-portrait" aria-label="Portrait of Kanhaiya Gawade">
        <div class="portrait-disc">
          <img
            :src="`${assetBase}profile.png`"
            alt="Kanhaiya Gawade smiling"
            fetchpriority="high"
          />
        </div>
        <span class="portrait-sticker">curious<br />by nature</span>
        <svg class="portrait-sparkle" viewBox="0 0 56 56" aria-hidden="true">
          <path d="M28 2c1 15 10 24 26 26-16 2-25 11-26 26C26 39 17 30 2 28 17 26 26 17 28 2Z" />
        </svg>
      </div>
    </section>

    <section id="experience" class="section section-paper">
      <div class="shell">
        <div class="section-heading">
          <p class="eyebrow">The work so far</p>
          <h2>Experience, <span class="serif-italic">in practice.</span></h2>
          <p class="section-lede">Building confidence in complex financial journeys, one test at a time.</p>
        </div>
        <article class="experience-card">
          <div class="experience-top">
            <div>
              <p class="experience-label">Professional experience</p>
              <h3>Wipro Technologies</h3>
              <p class="experience-role">QA Automation Engineer <span aria-hidden="true">·</span> SDET</p>
            </div>
            <p class="experience-date">March 2023 <span>—</span> Present</p>
          </div>
          <div class="experience-context">
            <p><span>Client</span>A UK premium finance provider</p>
            <p><span>Domain</span>UK Banking &amp; Financial Services (BFSI)</p>
          </div>
          <ul class="experience-list">
            <li>UI automation with Selenium WebDriver and Java</li>
            <li>API automation and validation with Playwright API, Postman and ReadyAPI</li>
            <li>Enterprise automation with Tricentis Tosca</li>
            <li>Automation framework development, maintenance, pack preparation and execution</li>
            <li>Functional, regression, integration and system testing</li>
            <li>Loan creation, applicant onboarding and premium finance workflows</li>
            <li>Individual, partnership, LLP and limited company applicant scenarios</li>
            <li>AML and maker-checker workflow validation</li>
            <li>Test management with qTest and ALM Octane</li>
            <li>SQL and database validation</li>
            <li>Agile/Scrum, sprint activities and defect management</li>
            <li>Exploring modern automation architecture and AI/LLM quality engineering</li>
          </ul>
        </article>
      </div>
    </section>

    <section id="skills" class="section">
      <div class="shell skills-layout">
        <div class="section-heading">
          <p class="eyebrow">My toolkit</p>
          <h2>Curious mind.<br /><span class="serif-italic">Growing toolkit.</span></h2>
          <p class="section-lede">Tools I use in quality engineering, plus a few I'm getting to know.</p>
        </div>
        <div class="skills-panel">
          <h3>Working with</h3>
          <ul class="skill-chips">
            <li v-for="skill in skills" :key="skill">{{ skill }}</li>
          </ul>
          <h3 class="learning-title">Currently learning</h3>
          <ul class="skill-chips skill-chips-learning">
            <li v-for="skill in learningSkills" :key="skill">{{ skill }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section id="bfsi" class="section bfsi-section">
      <div class="shell bfsi-layout">
        <div class="section-heading">
          <p class="eyebrow">The value I bring</p>
          <h2>Why hire <span class="serif-italic">me.</span></h2>
          <p class="section-lede">
            I work across the complete application journey - from planning and development
            through testing, deployment and long-term support.
          </p>
          <p class="hire-principle">
            My developer mindset helps me find the issues beyond a checklist. I believe quality
            is not only about meeting requirements; it is about shaping a product that genuinely
            serves people in the best possible way.
          </p>
        </div>
        <div class="hire-card" aria-label="Ways I can add value">
          <div class="hire-step">
            <span class="hire-number">01</span>
            <div>
              <h3>Modernising existing projects</h3>
              <p>
                Assess current automation packs, understand critical business flows and migrate
                them into reliable, maintainable solutions.
              </p>
            </div>
          </div>
          <div class="hire-step">
            <span class="hire-number">02</span>
            <div>
              <h3>Strengthening the full lifecycle</h3>
              <p>
                Move from resource planning and test strategy to framework design, execution,
                evidence, Jenkins, closure reporting and release support.
              </p>
            </div>
          </div>
          <div class="hire-step">
            <span class="hire-number">03</span>
            <div>
              <h3>Setting up new agile projects</h3>
              <p>
                Bring proven BFSI experience to create stable automation foundations, replace
                fragile approaches and keep delivery teams moving with confidence.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="shell hire-proof">
        <p>
          <span>Not just promises - proof over time.</span>
          A few practical projects, built and improved along the way.
        </p>
        <a href="#projects">Explore my work <span aria-hidden="true">↓</span></a>
      </div>
    </section>

    <section id="projects" class="section section-paper">
      <div class="shell">
        <div class="section-heading projects-heading">
          <p class="eyebrow">Selected work &amp; explorations</p>
          <h2>Things I've <span class="serif-italic">worked on.</span></h2>
          <p class="section-lede">AI agents, banking clones and enterprise projects - built to solve, test and learn.</p>
        </div>
        <div class="project-grid">
          <article v-for="(project, index) in projects" :key="project.title" class="project-card">
            <div class="project-card-top">
              <span class="project-number">0{{ index + 1 }}</span>
              <span class="project-status" :class="`status-${project.status.toLowerCase()}`">
                {{ project.status }}
              </span>
            </div>
            <h3>{{ project.title }}</h3>
            <p class="project-summary">{{ project.summary }}</p>
            <ul class="project-tech" :aria-label="`${project.title} technologies`">
              <li v-for="technology in project.tech" :key="technology">{{ technology }}</li>
            </ul>
            <div v-if="project.githubUrl || project.demoUrl" class="project-links">
              <a
                v-if="project.githubUrl"
                :href="project.githubUrl"
                target="_blank"
                rel="noopener noreferrer"
              >View code <span aria-hidden="true">↗</span></a>
              <a
                v-if="project.demoUrl"
                :href="project.demoUrl"
                target="_blank"
                rel="noopener noreferrer"
              >Live demo <span aria-hidden="true">↗</span></a>
            </div>
            <p v-else class="private-note">No public link</p>
          </article>
        </div>
      </div>
    </section>

    <section id="more" class="section">
      <div class="shell more-grid">
        <article class="more-card teaching-card">
          <p class="eyebrow">The journey</p>
          <h2>Learning in<br /><span class="serif-italic">public.</span></h2>
          <p>
            Every project is a chance to understand one more tool, one more system and one
            more way to improve the result. I keep building, documenting and refining.
          </p>
          <svg viewBox="0 0 92 44" aria-hidden="true"><path d="M3 8c34 33 49 34 85 11m0 0L74 17m14 2-4 14" /></svg>
        </article>
        <article class="more-card founder-card">
          <p class="eyebrow">A wider perspective</p>
          <h2>Building &amp;<br /><span class="serif-italic">helping.</span></h2>
          <p>
            Beyond testing, I have explored founding, product building and sharing practical
            solutions through Skillstro.
          </p>
          <a
            class="button button-dark"
            :href="profile.entrepreneurship.url"
            target="_blank"
            rel="noopener noreferrer"
          >Visit Skillstro <span aria-hidden="true">↗</span></a>
        </article>
        <article class="more-card notes-card">
          <p class="eyebrow">Enough said</p>
          <h2>See some proof<br /><span class="serif-italic">of the work.</span></h2>
          <p>
            Not every experience can fit neatly on a page. My projects show how I turn ideas
            into working products, improve testing flows and keep learning in public.
          </p>
          <a class="notes-link" href="#projects">Explore selected projects <span aria-hidden="true">↗</span></a>
        </article>
      </div>
    </section>

    <section id="contact" class="contact-section">
      <div class="shell contact-content">
        <p class="eyebrow">Have a good one in mind?</p>
        <h2>Let's make quality<br /><span class="serif-italic">part of the story.</span></h2>
        <p>I'm always glad to connect about quality engineering, automation and what's next.</p>
        <div class="contact-links">
          <a :href="`mailto:${profile.email}`">Email: {{ profile.email }} <span aria-hidden="true">↗</span></a>
          <a :href="`tel:${profile.mobile.replace(/\s/g, '')}`">Call: {{ profile.mobile }} <span aria-hidden="true">↗</span></a>
          <a
            :href="profile.whatsapp"
            target="_blank"
            rel="noopener noreferrer"
          >Ping me on WhatsApp <span aria-hidden="true">↗</span></a>
          <a
            v-if="profile.linkedIn"
            :href="profile.linkedIn"
            target="_blank"
            rel="noopener noreferrer"
          >LinkedIn <span aria-hidden="true">↗</span></a>
          <a
            v-if="profile.github"
            :href="profile.github"
            target="_blank"
            rel="noopener noreferrer"
          >GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <footer class="footer shell">
        <a class="wordmark footer-mark" href="#home" aria-label="Back to top">
          <img :src="`${assetBase}site-logo.jpg`" alt="" />
        </a>
        <p>Made with care by {{ profile.name }}.</p>
        <a class="back-to-top" href="#home">Back to top <span aria-hidden="true">↑</span></a>
      </footer>
    </section>
  </main>
</template>
