import { companyInfo } from '@/data/infos'
import CustomLink from '@/components/ui/Link'

export default function PolitiqueConfidentialitePage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 pt-28 pb-12">
      <section>
        <h1 className="mb-2 text-3xl font-bold">Politique de confidentialité</h1>
        <p className="text-sm text-neutral-500">Dernière mise à jour : 22 décembre 2026</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">1. Éditeur et responsable du traitement</h2>
        <p>
          Le présent site est édité par <strong>{companyInfo.name}</strong>, SASU, dont le
          fondateur est {companyInfo.founder}.
        </p>
        <p>
          SIRET : {companyInfo.siret}
          <br />
          Localisation : {companyInfo.locality}, France
          <br />
          Email :{' '}
          <CustomLink
            href={`mailto:${companyInfo.email}`}
            subject="Contact Confidentialité"
          >
            {companyInfo.email}
          </CustomLink>
          <br />
          Téléphone : {companyInfo.phone}
        </p>
        <p>
          {companyInfo.name} est responsable du traitement des données personnelles collectées via
          ce site. Le site est hébergé sur une infrastructure exploitée par {companyInfo.name}.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">2. Données traitées et finalités</h2>

        <h3 className="text-lg font-semibold">2.1 Formulaire de contact</h3>
        <p>
          Lorsque vous utilisez le formulaire de contact, les données suivantes sont collectées :
          nom, adresse e-mail, numéro de téléphone (facultatif), motif du contact, sujet et contenu
          du message.
        </p>
        <p>
          Ces données sont utilisées uniquement pour répondre à votre demande, établir un premier
          contact et, le cas échéant, préparer une proposition commerciale ou un devis. Leur
          transmission est assurée par le prestataire d’acheminement d’e-mails Resend.
        </p>
        <p>
          Base légale : votre consentement et/ou l’exécution de mesures précontractuelles à votre
          demande, conformément au Règlement Général sur la Protection des Données (RGPD) et à la
          loi « Informatique et Libertés ».
        </p>
        <p>
          Conservation : les données sont conservées pendant la durée nécessaire au traitement de
          votre demande, puis archivées pour une durée maximale de 3 ans à compter du dernier
          contact, à des fins de suivi commercial et de preuve en cas de litige.
        </p>

        <h3 className="text-lg font-semibold">2.2 Espace client et administration</h3>
        <p>
          Un espace client est accessible sur ce site. Les comptes sont créés par l’administrateur
          du site et contiennent les données suivantes : code de référence client, nom et prénom,
          raison sociale, SIRET, adresse e-mail, numéro de téléphone (facultatif), ainsi qu’un mot
          de passe stocké uniquement sous forme hachée (bcrypt).
        </p>
        <p>
          Ces données sont utilisées pour gérer les comptes clients, permettre l’authentification
          et l’accès à l’espace client, et assurer le suivi de la relation commerciale.
        </p>
        <p>
          Base légale : l’exécution du contrat ou de mesures précontractuelles.
        </p>
        <p>
          Conservation : pendant la durée de la relation contractuelle, augmentée des délais de
          prescription légaux applicables.
        </p>
        <p>
          Les mots de passe ne sont jamais stockés en clair et ne sont jamais communiqués à des
          tiers. L’accès aux données clients est limité aux personnes habilitées disposant d’un
          compte administrateur.
        </p>

        <h3 className="text-lg font-semibold">2.3 Journaux techniques</h3>
        <p>
          Des journaux techniques de connexion et d’erreurs peuvent être générés par le serveur pour
          assurer la sécurité du site, diagnostiquer les incidents et prévenir les usages
          frauduleux. Ils sont conservés pendant une durée limitée strictement nécessaire à ces
          finalités.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">3. Destinataires et sous-traitants</h2>
        <p>
          Vos données ne sont ni revendues, ni louées, ni cédées à des fins publicitaires. Elles ne
          sont utilisées à des fins de prospection commerciale non sollicitée ni de mesure
          d’audience publicitaire.
        </p>
        <p>
          Elles peuvent être transmises uniquement aux prestataires techniques indispensables au
          fonctionnement du site :
        </p>
        <ul className="list-inside list-disc space-y-1">
          <li>Resend, pour l’acheminement des e-mails transactionnels (formulaire de contact) ;</li>
          <li>
            l’hébergeur de l’infrastructure, pour l’hébergement du site et de la base de données.
          </li>
        </ul>
        <p>
          Ces prestataires agissent sur instructions de l’éditeur, dans le respect du RGPD et sous
          des obligations de confidentialité et de sécurité appropriées. Lorsque des données sont
          transférées en dehors de l’Union européenne, ce transfert est encadré par des garanties
          conformes à la réglementation applicable.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">4. Cookies et traceurs</h2>
        <p>
          Lors de la simple consultation du site, aucun cookie publicitaire, analytique ou de
          réseaux sociaux n’est déposé.
        </p>
        <p>
          Un unique cookie technique de session est utilisé lorsque vous vous connectez à l’espace
          client : <code>__Host-wlzb_session</code> en production (ou <code>wlzb_session</code> en
          développement local). Il est nécessaire au fonctionnement de l’authentification et à la
          gestion de votre session. Il est limité au domaine du site, inaccessible en JavaScript
          (<code>HttpOnly</code>), protégé par l’attribut <code>Secure</code> en HTTPS et par
          <code>SameSite=Lax</code>, et expire au bout de 7 jours.
        </p>
        <p>
          Ce cookie étant strictement nécessaire au fonctionnement du service demandé, il ne
          requiert pas de consentement préalable. Vous pouvez néanmoins le supprimer ou le bloquer
          via les réglages de votre navigateur ; dans ce cas, la connexion à l’espace client ne sera
          plus possible.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">5. Vos droits (RGPD)</h2>
        <p>
          Conformément à la réglementation en vigueur, vous disposez des droits suivants sur vos
          données personnelles :
        </p>
        <ul className="list-inside list-disc space-y-1">
          <li>Droit d’accès</li>
          <li>Droit de rectification</li>
          <li>Droit à l’effacement</li>
          <li>Droit d’opposition</li>
          <li>Droit à la limitation du traitement</li>
          <li>Droit à la portabilité</li>
          <li>Droit de retirer votre consentement à tout moment</li>
        </ul>
        <p>
          Pour exercer ces droits, vous pouvez contacter :{' '}
          <CustomLink
            href={`mailto:${companyInfo.email}`}
            subject="Demande droits RGPD"
          >
            {companyInfo.email}
          </CustomLink>
          .
        </p>
        <p>
          Vous disposez également du droit d’introduire une réclamation auprès de la CNIL (
          <CustomLink href="https://www.cnil.fr">www.cnil.fr</CustomLink>) si vous estimez que vos
          droits ne sont pas respectés.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">6. Sécurité des données</h2>
        <p>
          Des mesures techniques et organisationnelles raisonnables sont mises en place pour
          protéger vos données contre la perte, l’accès non autorisé, la divulgation, l’altération
          ou la destruction : connexion chiffrée HTTPS, hachage des mots de passe (bcrypt), cookie
          de session sécurisé, en-têtes de sécurité HTTP et accès administrateur restreint.
        </p>
        <p>
          Cependant, aucun système n’étant totalement sécurisé, l’éditeur ne peut garantir une
          sécurité absolue des informations transmises via Internet. En cas de violation de données
          susceptible d’engendrer un risque élevé pour vos droits, vous serez informé dans les
          conditions prévues par le RGPD.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">7. Modification de la politique de confidentialité</h2>
        <p>
          L’éditeur se réserve le droit de modifier la présente politique de confidentialité à tout
          moment, notamment pour tenir compte de l’évolution du site, de ses services ou de la
          réglementation applicable.
        </p>
        <p>
          La version en vigueur est celle accessible sur cette page au moment de votre navigation.
          La date de dernière mise à jour figure en haut de cette page.
        </p>
      </section>
    </div>
  )
}
