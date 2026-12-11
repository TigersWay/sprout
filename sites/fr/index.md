---
eleventyExcludeFromCollections: true
---

<section class="py-16 text-center">
  <p class="text-sm font-semibold uppercase tracking-widest text-(--leaf-dark)">Smart plant care, sans culpabilité</p>
  <h1 class="mt-4 font-serif text-5xl font-bold text-(--ink)">Vos plantes ont composé le 1. <span class="text-(--leaf)">Elles veulent parler.</span></h1>
  <p class="mx-auto mt-6 max-w-2xl text-lg text-(--ink-soft)">
    Sprout, c'est la petite app maison connectée qui arrose, surveille et tutoie (gentiment) vos plantes à votre place.
    Née de la mort d'un ficus de bureau, propulsée par des Sensor Sticks et un Hub qui prend son travail
    <em>légèrement</em> trop au sérieux.
  </p>
  <div class="mt-8 flex justify-center gap-4">
    <a href="/{{ page.lang }}/docs/getting-started/" class="rounded-(--radius) bg-(--leaf-dark) px-6 py-3 font-semibold text-white hover:bg-(--leaf-dark)">Premiers pas — c'est facile, promis</a>
    <a href="/{{ page.lang }}/blog/" class="rounded-(--radius) border border-(--border) bg-(--surface) px-6 py-3 font-semibold text-(--ink) hover:bg-(--sage-soft)">Lire nos confessions</a>
  </div>
  <p class="mt-4 text-xs italic text-(--ink-soft)">Aucune plante n'a été blessée pendant la fabrication de ce site. Le ficus, lui, était déjà parti.</p>
</section>

<h2 class="sr-only">Ce que Sprout apporte à vos plantes</h2>
<section class="grid gap-6 py-12 sm:grid-cols-3">
  <div class="rounded-(--radius) border border-(--border) bg-(--surface) p-6">
    <h3 class="font-serif text-xl font-bold text-(--ink)">🌿 Sensor Sticks</h3>
    <p class="mt-2 text-(--ink-soft)">Humidité, lumière, température. À planter jusqu'au trait blanc — le Stick n'aime pas l'excès, un peu comme votre ficus.</p>
  </div>
  <div class="rounded-(--radius) border border-(--border) bg-(--surface) p-6">
    <h3 class="font-serif text-xl font-bold text-(--ink)">🧠 Le Sprout Hub</h3>
    <p class="mt-2 text-(--ink-soft)">Il collecte les données en Wi-Fi et Zigbee, puis prend des décisions à votre place. Ce qui, soyons honnêtes, est une bonne nouvelle pour vos plantes.</p>
  </div>
  <div class="rounded-(--radius) border border-(--border) bg-(--surface) p-6">
    <h3 class="font-serif text-xl font-bold text-(--ink)">💬 Alertes passives-agressives</h3>
    <p class="mt-2 text-(--ink-soft)">*« Ton sol est plus sec que ton humour, arrose. »* C'est une notification, mais c'est aussi une opportunité de grandir.</p>
  </div>
</section>

<section class="rounded-(--radius) bg-(--sage-soft) p-8 text-center">
  <p class="mx-auto max-w-xl font-serif text-2xl italic text-(--ink)">
    « Bonjour, je suis Sprout, et il semble que vous ayez un problème de cactus. »
  </p>
  <p class="mt-2 text-sm text-(--ink-soft)">— l'app, dans les 30 secondes suivant l'installation. On assume.</p>
</section>

<section class="py-12">
  <div class="grid gap-10 sm:grid-cols-3">
    <div>
      <h2 class="font-serif text-2xl font-bold text-(--ink)"><a href="/{{ lang }}/docs/" class="hover:text-(--leaf)">📘 Docs →</a></h2>
      <ul class="mt-4 list-none space-y-2">
        {%- for item in collections['docs-'+lang] %}
        <li><a class="text-(--ink-soft) hover:text-(--leaf)" href="{{ item.url }}">{{ item.data.title }}</a></li>
        {%- endfor %}
      </ul>
    </div>
    <div class="sm:col-span-2">
      <h2 class="font-serif text-2xl font-bold text-(--ink)"><a href="/{{ lang }}/blog/" class="hover:text-(--leaf)">🌱 Depuis le blog →</a></h2>
      <ul class="mt-4 list-none space-y-2">
        {%- for item in collections['blog-'+lang] %}
        <li><a class="text-(--ink-soft) hover:text-(--leaf)" href="{{ item.url }}">{{ item.data.title }} <span class="text-xs italic">({{ item.date | dateOnly }})</span></a></li>
        {%- endfor %}
      </ul>
    </div>
  </div>
</section>
