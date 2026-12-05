/*
 * Page « après l'événement » : comment s'est passée la Semaine de l'industrie 2026.
 * Texte validé par l'organisation (décembre 2026), photos de la galerie officielle dans /public/images/bilan.
 */

export type BilanImage = { name: string; alt: string; caption?: string; position?: string }

/* Chemin d'une photo du bilan (webp, avec repli jpg). */
export const photo = (name: string, ext: 'webp' | 'jpg' = 'webp') => `/images/bilan/${name}.${ext}`

export const GALLERY_URL = 'https://galerie.semaineindustrie.tg'

export const HERO = {
  image: { name: 'hero', alt: 'La grande salle du Palais des Congrès de Lomé, pleine, pendant la Semaine de l’industrie 2026' } as BilanImage,
  kicker: 'Lomé — Du 16 au 22 novembre 2026',
  headline: 'Semaine de l’industrie 2026',
  lead: 'Retour sur cinq jours de découvertes, de rencontres et d’immersion au cœur de l’industrie togolaise.',
}

/* Chiffres clés : masqués sur la page en attendant les chiffres officiels publiés. */
export const KEY_FIGURES: { value: string; label: string }[] = [
  { value: '5', label: 'jours d’industrie ouverte' },
  { value: '13', label: 'usines labellisées « Usine ouverte »' },
  { value: '970', label: 'inscriptions sur la plateforme' },
  { value: '969', label: 'photos dans la galerie officielle' },
]

export type ArticleBlock =
  | { type: 'section'; label: string; title: string }
  | { type: 'p'; text: string }
  | { type: 'quote'; text: string; author: string; role: string; photo: BilanImage }
  | { type: 'image'; image: BilanImage }
  | { type: 'images'; caption: string; images: BilanImage[] }
  | { type: 'closing'; title: string }
  | { type: 'tagline'; text: string }

export const ARTICLE = {
  title: 'Thème de l’édition',
  theme: 'Accélérer l’industrialisation togolaise : transformation productive, innovation et compétitivité',
  lead:
    'Pour sa première édition, la Semaine de l’industrie au Togo a réuni, au Palais des Congrès de Lomé et au sein des sites industriels partenaires, autorités, acteurs du secteur industriel, établissements de formation, élèves, étudiants et grand public autour d’une ambition commune : rendre l’industrie accessible à tous.',
  blocks: [
    { type: 'p', text: 'Organisée par le ministère délégué chargé de la Promotion des investissements, de l’Industrie et de la Souveraineté économique, cette première édition a traduit en expériences concrètes toute l’ambition de « L’industrie à portée de main ».' },
    { type: 'p', text: 'Ouvrir les portes des usines, faire découvrir la diversité des métiers industriels et les formations qui y conduisent, susciter de nouvelles ambitions professionnelles, valoriser les parcours de celles et ceux qui évoluent dans le secteur et mettre en lumière le savoir-faire des entreprises togolaises : tels étaient les objectifs de cette initiative.' },
    { type: 'p', text: 'À travers les visites d’usines, les panels, les rencontres avec les professionnels et l’exposition « Fabriqué au Togo », le public a été invité à découvrir l’industrie sous ses différentes facettes, au plus près de celles et ceux qui la font vivre.' },

    { type: 'section', label: 'Lundi 16 novembre', title: 'Une première édition officiellement lancée' },
    { type: 'p', text: 'La première édition de la Semaine de l’industrie s’est ouverte au Palais des Congrès de Lomé, en présence des autorités, des acteurs du secteur industriel, des partenaires, des élèves et du grand public.' },
    { type: 'p', text: 'Dans son allocution d’ouverture, le ministre délégué chargé de la Promotion des investissements, de l’Industrie et de la Souveraineté économique, le Dr Arthur Lilas TRIMUA, a souligné la nécessité de faire de l’industrie un secteur accessible à tous.' },
    {
      type: 'quote',
      text: 'L’industrie n’est pas un espace réservé à quelques privilégiés. Elle est aussi un espace de créativité, de travail et d’opportunités. Notre responsabilité est de vous en ouvrir les portes.',
      author: 'Dr Arthur Lilas TRIMUA',
      role: 'Ministre délégué chargé de la Promotion des investissements, de l’Industrie et de la Souveraineté économique',
      /* Photo de l'allocution d'ouverture, en portrait à côté de la citation. */
      photo: { name: 'ministre', alt: 'Allocution d’ouverture du ministre délégué, le Dr Arthur Lilas TRIMUA', position: '45% 20%' },
    },
    { type: 'p', text: 'La cérémonie a également été marquée par la remise des labels « Usine ouverte » et « École partenaire ». Ces distinctions viennent reconnaître l’engagement des entreprises industrielles qui ont accepté d’ouvrir leurs portes au public et celui des établissements scolaires qui se sont associés à cette initiative pour rapprocher leurs élèves du monde industriel.' },
    { type: 'image', image: { name: 'labels', alt: 'Remise d’un label « École partenaire » sur la scène du Palais des Congrès', caption: 'Remise des labels « Usine ouverte » et « École partenaire ».' } },
    { type: 'p', text: 'Dans le prolongement de la cérémonie d’ouverture, un panel consacré au thème de cette première édition a croisé les regards et les expériences de différents acteurs sur les perspectives de développement de l’industrie togolaise.' },
    { type: 'p', text: 'Les discussions ont porté sur la transformation productive, l’innovation et la compétitivité, avec une attention particulière accordée aux conditions nécessaires au développement du secteur industriel national.' },
    { type: 'image', image: { name: 'panel-theme', alt: 'Les panélistes sur la scène du Palais des Congrès, sous l’écran du panel', caption: 'Panel consacré au thème de la Semaine de l’industrie 2026.' } },
    { type: 'p', text: 'Cette première journée a également été marquée par l’inauguration, par le ministre délégué, de l’exposition « Fabriqué au Togo ». Pensée comme une vitrine de la production nationale, elle a offert aux entreprises togolaises un espace pour présenter leurs produits, valoriser leurs savoir-faire et aller à la rencontre des consommateurs.' },
    { type: 'image', image: { name: 'stands', alt: 'Le ministre délégué et les autorités devant un stand de l’exposition', caption: 'Inauguration de l’exposition « Fabriqué au Togo » et visite des stands.' } },

    { type: 'section', label: 'Mardi 17 novembre', title: 'La jeunesse à la découverte des métiers de l’industrie' },
    { type: 'p', text: 'Comment fonctionne une usine ? Quels métiers interviennent dans la fabrication d’un produit ? Quelles formations permettent d’y accéder ?' },
    { type: 'p', text: 'La deuxième journée de la Semaine de l’industrie a placé ces questions au cœur de son programme, en associant découverte du terrain, orientation professionnelle et partage d’expériences.' },
    { type: 'p', text: 'Dès la matinée, les premières visites d’usines destinées aux établissements scolaires ont conduit les élèves au sein des sites industriels partenaires. Guidés par les équipes de production, ils ont découvert le fonctionnement des installations, les différentes étapes de fabrication ainsi que les métiers et les compétences mobilisés au quotidien dans les usines.' },
    { type: 'image', image: { name: 'ecoles-usines', alt: 'Des élèves écoutent les explications d’un responsable pendant une visite d’usine', caption: 'Immersion des élèves au sein des sites industriels partenaires.', position: 'top' } },
    { type: 'p', text: 'L’après-midi, la découverte s’est poursuivie au Palais des Congrès de Lomé avec le Forum d’orientation des métiers, qui a mobilisé 15 universités et réuni plus de 1 000 participants.' },
    { type: 'p', text: 'Pensé comme un espace de dialogue entre la jeunesse et le monde industriel, le forum a permis d’aborder les perspectives de formation, d’emploi et de carrière dans le secteur.' },
    { type: 'p', text: 'Face aux élèves et aux étudiants, les professionnels ont présenté leurs métiers, retracé leurs parcours de formation et partagé les réalités de leur quotidien. Une occasion pour les jeunes de mieux comprendre les débouchés du secteur, d’affiner leurs choix d’orientation et de se projeter dans un avenir professionnel au sein de l’industrie.' },
    { type: 'image', image: { name: 'forum-echange', alt: 'Un intervenant au micro pendant le Forum d’orientation des métiers', caption: 'Échanges entre les jeunes et les professionnels lors du Forum d’orientation des métiers.', position: 'center 30%' } },
    { type: 'p', text: 'Avec le panel « Ils ont commencé petit », la journée a pris une dimension entrepreneuriale.' },
    { type: 'p', text: 'Des industriels établis sont revenus sur leurs débuts, les défis rencontrés et les différentes étapes qui ont jalonné le développement de leurs entreprises.' },
    { type: 'p', text: 'À travers leurs témoignages et les réponses apportées aux questions du public, ils ont abordé les réalités de l’entrepreneuriat industriel, de la création d’une activité à son développement. Des expériences qui ont nourri la réflexion des participants sur les possibilités d’entreprendre dans le secteur.' },
    { type: 'image', image: { name: 'g07', alt: 'Des industriels sur la scène du panel « Ils ont commencé petit »', caption: 'Témoignages d’industriels lors du panel « Ils ont commencé petit ».' } },

    { type: 'section', label: 'Mercredi 18 novembre', title: 'Les femmes au cœur de l’industrie' },
    { type: 'p', text: 'La troisième journée a consacré une place particulière aux femmes, à leurs parcours professionnels et à leur contribution au développement industriel du Togo.' },
    { type: 'p', text: 'Réunies autour du panel « Les métiers de l’industrie au féminin », des professionnelles aux parcours variés ont partagé leurs expériences, évoqué les réalités de leurs métiers et échangé avec le public sur la place des femmes dans le secteur industriel.' },
    { type: 'p', text: 'Au-delà des singularités de chaque parcours, un message commun s’est dégagé des discussions : aucun domaine de l’industrie ne doit être considéré comme inaccessible aux femmes.' },
    { type: 'p', text: 'Les échanges ont ainsi permis d’interroger les stéréotypes encore associés à certains métiers industriels et d’encourager les jeunes femmes à envisager, sans a priori, les possibilités de formation, de carrière et d’entrepreneuriat dans le secteur.' },
    { type: 'image', image: { name: 'panel-feminin', alt: 'Une panéliste prend la parole pendant le panel « Les métiers de l’industrie au féminin »', caption: 'Partages d’expériences lors du panel « Les métiers de l’industrie au féminin ».', position: 'center 30%' } },
    { type: 'p', text: 'La matinée s’est poursuivie avec une rencontre intergénérationnelle consacrée aux emblématiques Nana Benz.' },
    { type: 'p', text: 'Figures historiques de l’entrepreneuriat féminin togolais, elles ont marqué l’histoire économique du pays par leur audace, leur esprit entrepreneurial et leur sens des affaires, contribuant ainsi à l’essor du secteur textile.' },
    { type: 'p', text: 'Le partage de leurs expériences a permis de revenir sur cet héritage entrepreneurial, tout en inscrivant les échanges dans une réflexion sur les perspectives de développement de la filière textile togolaise.' },
    { type: 'image', image: { name: 'nana-benz', alt: 'Une intervenante prend la parole pendant la rencontre avec les Nana Benz', caption: 'Rencontre et échanges avec les Nana Benz.' } },
    { type: 'p', text: 'Dans l’après-midi, les visites d’usines se sont poursuivies. De nouveaux groupes de jeunes ont rejoint les sites industriels partenaires pour découvrir les installations, les procédés de fabrication et l’organisation du travail au sein des unités de production.' },
    { type: 'image', image: { name: 'g10', alt: 'Un guide montre une installation à des jeunes en casque et gilet', caption: 'Découverte des installations industrielles lors des visites d’usines.' } },

    { type: 'section', label: 'Jeudi 19 et vendredi 20 novembre', title: 'Quand l’industrie ouvre ses portes au grand public' },
    { type: 'p', text: 'Après les visites destinées aux établissements scolaires, les journées du jeudi et du vendredi ont offert aux particuliers l’occasion de découvrir, à leur tour, l’industrie togolaise de l’intérieur.' },
    { type: 'p', text: 'Au sein des usines, ils ont pu suivre les différentes étapes de production, observer les équipements en fonctionnement et échanger avec les équipes sur leurs activités et leurs méthodes de travail.' },
    { type: 'p', text: 'Ces visites ont permis de découvrir ce qui se joue en amont des produits finis : les procédés de transformation, la diversité des compétences mobilisées et le savoir-faire nécessaire à leur fabrication.' },
    { type: 'p', text: 'Une occasion de mieux connaître les entreprises industrielles togolaises et de porter un regard nouveau sur la production locale.' },
    { type: 'image', image: { name: 'visites', alt: 'Des visiteurs en casque et gilet de sécurité pendant une visite d’usine', caption: 'Immersion du grand public au sein des usines partenaires.' } },

    { type: 'section', label: 'Tout au long de la semaine', title: '« Fabriqué au Togo » : une vitrine du savoir-faire industriel national' },
    { type: 'p', text: 'En parallèle des panels, des rencontres et des visites d’usines, l’exposition « Fabriqué au Togo » a animé le Palais des Congrès de Lomé du lundi au vendredi.' },
    { type: 'p', text: 'Tout au long de la semaine, les marques togolaises ont accueilli les visiteurs sur leurs stands, leur faisant découvrir la diversité des produits issus de l’industrie nationale.' },
    { type: 'p', text: 'Au-delà de la présentation des produits, l’exposition a constitué un espace d’échange privilégié entre les entreprises et les consommateurs leur permettant de mieux connaître les marques locales, de découvrir leurs savoir-faire et d’apprécier la diversité de l’offre industrielle togolaise.' },
    { type: 'p', text: 'En donnant davantage de visibilité aux entreprises et à leurs produits, « Fabriqué au Togo » a également contribué à rapprocher la production nationale des habitudes de consommation.' },
    {
      type: 'images',
      caption: 'Les exposants, leurs produits et les visiteurs de l’exposition « Fabriqué au Togo ».',
      images: [
        { name: 'expo-2', alt: 'Un exposant présente ses produits à la délégation officielle' },
        { name: 'expo-3', alt: 'Une exposante échange avec les visiteurs devant son stand' },
        { name: 'expo-1', alt: 'Un stand de marque togolaise à l’exposition' },
      ],
    },

    { type: 'closing', title: 'Une première édition pour rapprocher durablement l’industrie de son public' },
    { type: 'p', text: 'En favorisant les rencontres entre le monde industriel, les établissements de formation, la jeunesse et le grand public, cette première édition a créé des passerelles entre l’industrie togolaise et la société.' },
    { type: 'p', text: 'Elle a permis d’aborder l’industrie au-delà des enjeux économiques et des unités de production, en mettant également en lumière sa dimension humaine, les compétences qu’elle mobilise et les perspectives qu’elle ouvre.' },
    { type: 'p', text: 'Mieux connaître l’industrie, c’est aussi mieux comprendre son rôle dans notre quotidien, prendre conscience des opportunités qu’elle offre et permettre à chacun d’envisager la place qu’il pourrait y occuper.' },
    { type: 'p', text: 'C’est dans cette perspective que s’inscrit la vocation de la Semaine de l’industrie, appelée à se poursuivre au fil des prochaines éditions.' },
    { type: 'tagline', text: 'L’industrie à portée de main.' },
  ] as ArticleBlock[],
}

export const GALLERY_TITLE = 'La semaine en images'
export const GALLERY_INTRO =
  'De la cérémonie d’ouverture aux visites d’usines, en passant par les panels, les rencontres et l’exposition « Fabriqué au Togo », retrouvez en images les temps forts qui ont marqué cette première édition.'
export const GALLERY_CTA = 'Découvrir la galerie officielle'

export const GALLERY: BilanImage[] = [
  { name: 'g01', alt: 'Des élèves en uniforme arrivent au Palais des Congrès', caption: 'Arrivée des participants' },
  { name: 'g02', alt: 'Les officiels installés au premier rang de la grande salle', caption: 'Installation des officiels' },
  { name: 'g03', alt: 'Remise d’un label « Usine ouverte »', caption: 'Remise des labels' },
  { name: 'ouverture', alt: 'Allocution à la tribune du Palais des Congrès', caption: 'Allocutions officielles' },
  { name: 'g04', alt: 'Le ministre délégué échange avec un exposant', caption: 'Exposition « Fabriqué au Togo »' },
  { name: 'g05', alt: 'Des élèves pendant une visite d’usine', caption: 'Visites d’usines par les écoles' },
  { name: 'g06', alt: 'Vue générale de la grande salle pendant le Forum d’orientation des métiers', caption: 'Forum d’orientation des métiers' },
  { name: 'temoignages', alt: 'Des élèves applaudissent dans la grande salle', caption: 'Panel « Ils ont commencé petit »' },
  { name: 'femmes', alt: 'Photo de groupe des intervenantes et des autorités', caption: 'Les métiers de l’industrie au féminin' },
  { name: 'g09', alt: 'Une participante prend la parole dans la salle', caption: 'Échanges avec la salle' },
  { name: 'g11', alt: 'Photo de groupe des visiteurs devant un site industriel', caption: 'Visites d’usines' },
  { name: 'expo-2', alt: 'Un exposant présente ses produits à la délégation officielle', caption: 'Exposition « Fabriqué au Togo »' },
]

/* Contacts du ministère (mêmes que le site de la conférence PPP). */
export const CONTACTS = [
  { label: 'Adresse', value: 'BP : 3250 Lomé - TOGO', href: 'https://www.investissement.gouv.tg' },
  { label: 'Email', value: 'secretariat@investissement.gouv.tg', href: 'mailto:secretariat@investissement.gouv.tg' },
  { label: 'Site web', value: 'www.investissement.gouv.tg', href: 'https://www.investissement.gouv.tg' },
]

export const EVENT_INFO = [
  { label: 'Dates', value: 'Du 16 au 22 novembre 2026' },
  { label: 'Lieux', value: 'Palais des Congrès de Lomé et sites industriels partenaires' },
]

export const ORGANIZER = {
  title: 'Organisation',
  name: 'Ministère délégué chargé de la Promotion des investissements, de l’Industrie et de la Souveraineté économique.',
  logo: { src: '/brand/bloc-ministere-mdpise.png', alt: 'République togolaise · Ministère délégué chargé de la Promotion des investissements, de l’Industrie et de la Souveraineté économique' },
}
