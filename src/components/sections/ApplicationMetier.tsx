import CustomLink from '@/components/ui/Link'

const menuApplicationMetier = [
  {
    id: '1',
    label: "De l'idée à la mise en production",
    description:
      "Une seule personne pour la conception, le design, le développement, l'hébergement et les évolutions. Ce qui vous fera gagner du temps et de l'argent.",
  },
  {
    id: '2',
    label: 'Gestion de stocks et logistique',
    description:
      'Optimisez votre chaîne d’approvisionnement avec une solution sur mesure pour suivre vos stocks en temps réel, gérer vos commandes et automatiser vos alertes de réapprovisionnement.',
  },
  {
    id: '3',
    label: 'Système de réservation en ligne',
    description:
      'Simplifiez la prise de rendez-vous pour vos clients avec une interface intuitive, une gestion de calendrier dynamique et des notifications automatiques par email ou SMS.',
  },
  {
    id: '4',
    label: 'Plateforme E-commerce sur mesure',
    description:
      'Une boutique en ligne unique qui reflète votre identité de marque, avec une expérience utilisateur fluide, un tunnel d’achat optimisé et une intégration complète de vos moyens de paiement.',
  },
  {
    id: '5',
    label: 'Tableau de bord IoT et monitoring',
    description:
      'Visualisez et contrôlez vos données en temps réel grâce à des solutions IoT connectées, permettant une surveillance à distance et une analyse prédictive de vos équipements.',
  },
]

export default function ApplicationMetier() {
  return (
    <section
      id="application-metiers"
      aria-labelledby="application-metiers-title"
      className="relative z-10 scroll-mt-16 bg-primary-950/80 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="lg:sticky lg:top-24 lg:order-2 lg:self-start">
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-accent-400 uppercase">
              Applications métier
            </p>
            <h2
              id="application-metiers-title"
              className="font-display text-3xl font-bold tracking-tight text-secondary-50 sm:text-4xl"
            >
              Le logiciel que votre métier réclame, développé de A à Z.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-secondary-200/75">
              Quand aucun outil du marché ne correspond vraiment à votre façon de travailler, je
              développe le vôtre. Cadrage, base de données, interfaces, automatisations,
              intelligence artificielle, hébergement et mise en production : tout est fait ici, par
              la même personne, et beaucoup plus vite qu&apos;un développement classique.
            </p>
            <div className="mt-6">
              <CustomLink href="/#contact" variant="primary">
                Discuter de mon besoin
              </CustomLink>
            </div>
          </div>

          <ol className="list-none space-y-4 lg:order-1">
            {menuApplicationMetier.map((item) => (
              <li
                key={item.id}
                className="rounded-2xl border border-secondary-400/10 bg-secondary-400/[0.03] p-5 transition-colors hover:border-accent-500/30"
              >
                <div className="flex items-start gap-4">
                  <span className="font-display flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-500/10 text-sm font-bold text-accent-300">
                    {item.id}
                  </span>
                  <div>
                    <h3 className="font-display mb-1.5 text-lg font-semibold text-secondary-50">
                      {item.label}
                    </h3>
                    <p className="mb-0 text-sm leading-relaxed text-secondary-200/70">
                      {item.description}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
