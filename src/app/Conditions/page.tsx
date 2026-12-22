import { companyInfo } from '@/data/infos'
import CustomLink from '@/components/ui/Link'

export default function ConditionsUtilisationPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 pt-28 pb-12">
      <section>
        <h1 className="mb-2 text-3xl font-bold">Conditions générales d’utilisation</h1>
        <p className="text-sm text-neutral-500">Dernière mise à jour : 22 décembre 2026</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">1. Éditeur du site</h2>
        <p>
          Le présent site est édité par <strong>{companyInfo.name}</strong>, SASU, dont le fondateur
          est {companyInfo.founder}.
        </p>
        <p>
          SIRET : {companyInfo.siret}
          <br />
          Localisation : {companyInfo.locality}, France
          <br />
          Email :{' '}
          <CustomLink href={`mailto:${companyInfo.email}`}>{companyInfo.email}</CustomLink>
          <br />
          Téléphone : {companyInfo.phone}
        </p>
        <p>
          Le site est hébergé sur une infrastructure exploitée par {companyInfo.name}. Pour toute
          question relative aux présentes conditions, vous pouvez utiliser les coordonnées
          ci-dessus.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">2. Objet des conditions d’utilisation</h2>
        <p>
          Les présentes conditions générales d’utilisation (ci-après « CGU ») ont pour objet de
          définir les modalités et conditions d’accès au site et de son utilisation par tout
          utilisateur, y compris l’accès à l’espace client.
        </p>
        <p>
          En accédant au site et en le consultant, vous reconnaissez avoir pris connaissance des
          présentes CGU et les accepter sans réserve. Si vous n’acceptez pas ces conditions, vous
          devez cesser d’utiliser le site.
        </p>
        <p>
          Les informations et services présentés sur le site le sont à titre de présentation. Les
          prestations proposées par {companyInfo.name} font l’objet d’un devis et/ou d’un contrat
          distinct accepté par le client ; les présentes CGU ne constituent pas des conditions
          générales de vente et ne se substituent pas à ce document contractuel.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">3. Accès au site</h2>
        <p>
          Le site est accessible gratuitement depuis tout appareil disposant d’un accès à Internet.
          L’utilisateur doit disposer d’un matériel et d’une connexion compatibles et supporter les
          éventuels frais d’accès à Internet.
        </p>
        <p>
          L’éditeur s’efforce de maintenir le site accessible en permanence, sous réserve des
          opérations de maintenance, de mise à jour, de sécurité ou de cas de force majeure.
          L’éditeur ne saurait être tenu responsable en cas d’indisponibilité temporaire ou
          prolongée du site, quelle qu’en soit la cause, ni des éventuelles pertes de données ou
          interruptions de service qui en résulteraient.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">4. Espace client et comptes utilisateurs</h2>
        <p>
          L’accès à l’espace client nécessite la création d’un compte par l’administrateur du site,
          qui vous communique un identifiant et un mot de passe temporaire. Ces identifiants sont
          strictement personnels et confidentiels.
        </p>
        <p>
          Vous vous engagez à ne pas partager vos identifiants, à ne pas laisser un tiers accéder à
          votre compte et à signaler sans délai toute utilisation non autorisée ou perte de
          confidentialité à l’adresse {companyInfo.email}. Toute action effectuée depuis votre
          compte est réputée effectuée par vous jusqu’à ce que vous ayez informé l’éditeur de sa
          compromission.
        </p>
        <p>
          L’éditeur se réserve le droit de suspendre ou supprimer un compte en cas de non-respect
          des présentes CGU, d’usage frauduleux ou de tentative d’atteinte à la sécurité du site.
        </p>
        <p>
          Les données personnelles liées au compte sont traitées conformément à la{' '}
          <CustomLink href="/Confidentialite">politique de confidentialité</CustomLink>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">5. Utilisation du site</h2>
        <p>
          L’utilisateur s’engage à utiliser le site dans le respect des lois et règlements en
          vigueur et des présentes CGU.
        </p>
        <p>L’utilisateur s’interdit notamment :</p>
        <ul className="list-inside list-disc space-y-1">
          <li>D’utiliser le site à des fins illégales, frauduleuses ou malveillantes.</li>
          <li>
            De tenter d’accéder de manière non autorisée aux systèmes d’information, comptes ou
            données d’autrui.
          </li>
          <li>
            De perturber ou tenter de perturber le bon fonctionnement du site (attaques, injections,
            surcharge, déni de service, etc.).
          </li>
          <li>
            D’extraire massivement le contenu du site (aspiration, scraping, réutilisation
            automatisée) sans autorisation écrite préalable.
          </li>
          <li>
            De contourner les mesures de sécurité ou de diffuser des contenus malveillants via les
            formulaires du site.
          </li>
        </ul>
        <p>
          L’éditeur se réserve le droit de restreindre ou de suspendre l’accès au site à tout
          utilisateur ne respectant pas ces obligations.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">6. Contenu du site</h2>
        <p>
          Les informations mises à disposition sur le site le sont à titre indicatif et peuvent
          évoluer. Malgré le soin apporté à leur exactitude et à leur mise à jour, l’éditeur ne
          peut garantir que les contenus soient exempts d’erreurs, d’omissions ou d’imprécisions.
        </p>
        <p>
          Les projets présentés dans le portfolio le sont à titre de référence et ne constituent pas
          une offre commerciale ferme. L’éditeur se réserve le droit de modifier, mettre à jour ou
          supprimer tout contenu, à tout moment et sans préavis.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">7. Propriété intellectuelle</h2>
        <p>
          Sauf mention contraire, l’ensemble des éléments présents sur ce site (textes, images,
          logos, icônes, maquettes, éléments graphiques, code, structure du site, etc.) est la
          propriété exclusive de {companyInfo.name}. Les marques, logos et contenus de tiers,
          notamment ceux des projets présentés, restent la propriété de leurs titulaires
          respectifs.
        </p>
        <p>
          Toute reproduction, représentation, modification, publication, adaptation, totale ou
          partielle, de ces éléments, par quelque moyen et sur quelque support que ce soit, est
          interdite sans autorisation écrite préalable.
        </p>
        <p>
          Toute utilisation non autorisée du site ou de l’un quelconque des éléments qu’il contient
          est susceptible d’engager la responsabilité de son auteur et de constituer une contrefaçon
          au sens du Code de la propriété intellectuelle.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">8. Liens hypertextes</h2>
        <p>
          Le site peut contenir des liens vers des sites ou ressources externes. Ces liens sont
          fournis uniquement pour faciliter la navigation de l’utilisateur.
        </p>
        <p>
          L’éditeur n’exerce aucun contrôle sur le contenu de ces sites tiers et ne saurait être
          tenu responsable de leur disponibilité, de leur contenu ou de tout dommage pouvant
          résulter de leur utilisation. La mise en place d’un lien vers le présent site est
          autorisée à condition qu’elle ne soit pas trompeuse et ne porte pas atteinte à l’image de
          {companyInfo.name}.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">9. Responsabilité</h2>
        <p>
          L’éditeur met en œuvre les moyens raisonnables pour assurer la disponibilité et la
          sécurité du site, sans garantie d’absence d’erreur ou d’interruption. Il ne peut être tenu
          responsable des dommages directs ou indirects résultant de l’utilisation du site, de
          l’impossibilité d’y accéder, ou de l’utilisation des informations qui y sont publiées.
        </p>
        <p>
          L’utilisateur est seul responsable de la manière dont il utilise le site et les
          informations qu’il y trouve, ainsi que de l’exactitude des informations qu’il transmet
          via les formulaires ou son compte.
        </p>
        <p>
          Aucune disposition des présentes CGU n’exclut la responsabilité de l’éditeur dans les cas
          où elle ne peut légalement être exclue, notamment envers les consommateurs.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">10. Données personnelles et cookies</h2>
        <p>
          Le traitement des données personnelles collectées via le site (formulaire de contact,
          espace client, journaux techniques) et l’utilisation des cookies sont décrits dans la{' '}
          <CustomLink href="/Confidentialite">politique de confidentialité</CustomLink>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">11. Évolution des conditions d’utilisation</h2>
        <p>
          L’éditeur se réserve le droit de modifier à tout moment les présentes CGU, notamment pour
          tenir compte de l’évolution du site, de ses services ou de la réglementation applicable.
          Les conditions applicables sont celles en vigueur au moment de votre navigation. La date
          de dernière mise à jour figure en haut de cette page.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">12. Droit applicable et juridiction compétente</h2>
        <p>
          Les présentes CGU sont soumises au droit français. En cas de litige, les parties
          s’efforceront d’abord de trouver une solution amiable. À défaut de résolution amiable,
          les tribunaux français compétents seront seuls compétents pour en connaître, sous
          réserve des dispositions légales applicables aux consommateurs (notamment en matière de
          médiation de la consommation).
        </p>
      </section>
    </div>
  )
}
