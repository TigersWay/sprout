---
eleventyExcludeFromCollections: true
---

<section class="py-16 text-center">
  <p class="text-sm font-semibold uppercase tracking-widest text-(--leaf-dark)">Smart plant care, sin culpa</p>
  <h1 class="mt-4 font-serif text-5xl font-bold text-(--ink)">Tus plantas marcaron tu número. <span class="text-(--leaf)">Quieren hablar.</span></h1>
  <p class="mx-auto mt-6 max-w-2xl text-lg text-(--ink-soft)">
    Sprout es la pequeña app de hogar inteligente que riega, vigila y regaña (con cariño) a tus plantas por ti.
    Nació de una suculenta muerta en la oficina, impulsada por Sensor Sticks y un Hub que se toma su trabajo
    <em>ligeramente</em> demasiado en serio.
  </p>
  <div class="mt-8 flex justify-center gap-4">
    <a href="/{{ page.lang }}/docs/getting-started/" class="rounded-(--radius) bg-(--leaf-dark) px-6 py-3 font-semibold text-white hover:bg-(--leaf-dark)">Primeros pasos — es fácil, lo prometemos</a>
    <a href="/{{ page.lang }}/blog/" class="rounded-(--radius) border border-(--border) bg-(--surface) px-6 py-3 font-semibold text-(--ink) hover:bg-(--sage-soft)">Leer nuestras confesiones</a>
  </div>
  <p class="mt-4 text-xs italic text-(--ink-soft)">Ninguna planta resultó herida durante la creación de este sitio. La suculenta, en cambio, ya se había ido.</p>
</section>

<h2 class="sr-only">Lo que Sprout hace por tus plantas</h2>
<section class="grid gap-6 py-12 sm:grid-cols-3">
  <div class="rounded-(--radius) border border-(--border) bg-(--surface) p-6">
    <h3 class="font-serif text-xl font-bold text-(--ink)">🌿 Sensor Sticks</h3>
    <p class="mt-2 text-(--ink-soft)">Humedad, luz, temperatura. Entiérralo hasta la línea blanca — al Stick no le gustan los excesos, como a tu suculenta.</p>
  </div>
  <div class="rounded-(--radius) border border-(--border) bg-(--surface) p-6">
    <h3 class="font-serif text-xl font-bold text-(--ink)">🧠 El Sprout Hub</h3>
    <p class="mt-2 text-(--ink-soft)">Recoge los datos por Wi-Fi y Zigbee, y luego toma decisiones por ti. Lo cual, seamos honestos, es una buena noticia para tus plantas.</p>
  </div>
  <div class="rounded-(--radius) border border-(--border) bg-(--surface) p-6">
    <h3 class="font-serif text-xl font-bold text-(--ink)">💬 Alertas pasivo-agresivas</h3>
    <p class="mt-2 text-(--ink-soft)">*«Tu tierra está más seca que tu sentido del humor. Riégala.»* Es una notificación, pero también una oportunidad de crecer.</p>
  </div>
</section>

<section class="rounded-(--radius) bg-(--sage-soft) p-8 text-center">
  <p class="mx-auto max-w-xl font-serif text-2xl italic text-(--ink)">
    «Hola, soy Sprout, y parece que tienes un problema con tus suculentas.»
  </p>
  <p class="mt-2 text-sm text-(--ink-soft)">— la app, 30 segundos después de la instalación. Lo asumimos.</p>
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
      <h2 class="font-serif text-2xl font-bold text-(--ink)"><a href="/{{ lang }}/blog/" class="hover:text-(--leaf)">🌱 Desde el blog →</a></h2>
      <ul class="mt-4 list-none space-y-2">
        {%- for item in collections['blog-'+lang] %}
        <li><a class="text-(--ink-soft) hover:text-(--leaf)" href="{{ item.url }}">{{ item.data.title }} <span class="text-xs italic">({{ item.date | dateOnly }})</span></a></li>
        {%- endfor %}
      </ul>
    </div>
  </div>
</section>
