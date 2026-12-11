---
eleventyExcludeFromCollections: true
---

<section class="py-16 text-center">
  <p class="text-sm font-semibold uppercase tracking-widest text-(--leaf-dark)">Smart plant care, minus the guilt</p>
  <h1 class="mt-4 font-serif text-5xl font-bold text-(--ink)">Your plants called. <span class="text-(--leaf)">They want a word.</span></h1>
  <p class="mx-auto mt-6 max-w-2xl text-lg text-(--ink-soft)">
    Sprout is the little smart-home app that waters, monitors and (gently) nags your plants for you.
    Born from a dead office monstera, powered by Sensor Sticks and a Hub that takes its job
    <em>slightly</em> too seriously.
  </p>
  <div class="mt-8 flex justify-center gap-4">
    <a href="/{{ page.lang }}/docs/getting-started/" class="rounded-(--radius) bg-(--leaf-dark) px-6 py-3 font-semibold text-white hover:bg-(--leaf-dark)">Get started — it's easy, we promise</a>
    <a href="/{{ page.lang }}/blog/" class="rounded-(--radius) border border-(--border) bg-(--surface) px-6 py-3 font-semibold text-(--ink) hover:bg-(--sage-soft)">Read our confessions</a>
  </div>
  <p class="mt-4 text-xs italic text-(--ink-soft)">No plants were harmed in the making of this website. The monstera was already gone.</p>
</section>

<h2 class="sr-only">What Sprout does for your plants</h2>
<section class="grid gap-6 py-12 sm:grid-cols-3">
  <div class="rounded-(--radius) border border-(--border) bg-(--surface) p-6">
    <h2 class="font-serif text-xl font-bold text-(--ink)">🌿 Sensor Sticks</h2>
    <p class="mt-2 text-(--ink-soft)">Moisture, light, temperature. Push it in up to the white line — the Stick doesn't like excess, kind of like your ficus.</p>
  </div>
  <div class="rounded-(--radius) border border-(--border) bg-(--surface) p-6">
    <h2 class="font-serif text-xl font-bold text-(--ink)">🧠 The Sprout Hub</h2>
    <p class="mt-2 text-(--ink-soft)">Pulls data over Wi-Fi and Zigbee, then makes decisions on your behalf. Which, let's be honest, is good news for your plants.</p>
  </div>
  <div class="rounded-(--radius) border border-(--border) bg-(--surface) p-6">
    <h2 class="font-serif text-xl font-bold text-(--ink)">💬 Passive-aggressive alerts</h2>
    <p class="mt-2 text-(--ink-soft)">*«Your soil is drier than your sense of humor.»* It's a notification, but it's also a growth opportunity.</p>
  </div>
</section>

<section class="rounded-(--radius) bg-(--sage-soft) p-8 text-center">
  <p class="mx-auto max-w-xl font-serif text-2xl italic text-(--ink)">
    "Hi, I'm Sprout, and it looks like you have a succulent problem."
  </p>
  <p class="mt-2 text-sm text-(--ink-soft)">— the app, within 30 seconds of setup. We stand by it.</p>
</section>

<section class="py-12">
  <div class="grid gap-10 sm:grid-cols-2">
    <div>
      <h2 class="font-serif text-2xl font-bold text-(--ink)"><a href="/{{ lang }}/docs/" class="hover:text-(--leaf)">📘 Docs →</a></h2>
      <ul class="mt-4 list-none space-y-2">
        {%- for item in collections['docs-'+lang] %}
        <li><a class="text-(--ink-soft) hover:text-(--leaf)" href="{{ item.url }}">{{ item.data.title }}</a></li>
        {%- endfor %}
      </ul>
    </div>
    <div>
      <h2 class="font-serif text-2xl font-bold text-(--ink)"><a href="/{{ lang }}/blog/" class="hover:text-(--leaf)">🌱 From the blog →</a></h2>
      <ul class="mt-4 list-none space-y-2">
        {%- for item in collections['blog-'+lang] %}
        <li><a class="text-(--ink-soft) hover:text-(--leaf)" href="{{ item.url }}">{{ item.data.title }} <span class="text-xs italic">({{ item.date | dateOnly }})</span></a></li>
        {%- endfor %}
      </ul>
    </div>
  </div>
</section>
