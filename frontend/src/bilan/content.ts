/*
 * Page « après l'événement » : comment s'est passée la Semaine de l'industrie 2026.
 * Texte, chiffres et photos de la page unique qui remplace le site public (sur le modèle du site PPP).
 * Photos : tirées de la galerie officielle (galerie.semaineindustrie.tg), dans /public/images/bilan.
 */

export type BilanImage = { name: string; alt: string; caption?: string; position?: string }

/* Chemin d'une photo du bilan (webp, avec repli jpg). */
export const photo = (name: string, ext: 'webp' | 'jpg' = 'webp') => `/images/bilan/${name}.${ext}`

export const GALLERY_URL = 'https://galerie.semaineindustrie.tg'

export const EVENT_META = {
  title: 'Semaine de l’industrie 2026',
  dates: 'du 16 au 20 novembre 2026',
  lieu: 'Palais des Congrès de Lomé et usines du Togo',
}

export const HERO = {
  image: { name: 'hero', alt: 'La grande salle du Palais des Congrès de Lomé, pleine, pendant la Semaine de l’industrie 2026' } as BilanImage,
  kicker: 'Lomé · du 16 au 20 novembre 2026',
  headline: 'Semaine de l’industrie 2026',
  lead: 'Retour sur cinq jours pendant lesquels l’industrie togolaise a ouvert ses portes.',
}

/* Chiffres clés (base de la plateforme d'inscription et de la galerie, novembre 2026). */
export const KEY_FIGURES: { value: string; label: string }[] = [
  { value: '5', label: 'jours d’industrie ouverte' },
  { value: '13', label: 'usines labellisées « Usine ouverte »' },
  { value: '970', label: 'inscriptions sur la plateforme' },
  { value: '969', label: 'photos dans la galerie officielle' },
]

export type ArticleBlock =
  | { type: 'day'; label: string; title: string }
  | { type: 'p'; text: string }
  | { type: 'image'; image: BilanImage }

/* Récit de la semaine. Brouillon à relire : aucune citation n'est inventée, les vraies peuvent être ajoutées ici. */
export const ARTICLE = {
  title: 'Thème :',
  theme: 'Accélérer l’industrialisation togolaise : transformation productive, innovation et compétitivité',
  lead:
    'Lomé, du 16 au 20 novembre 2026. La Semaine de l’industrie a réuni au Palais des Congrès de Lomé et dans les usines du pays autorités, industriels, écoles, jeunes et grand public, autour d’un même slogan : « L’industrie à portée de main ».',
  blocks: [
    {
      type: 'p',
      text: 'Organisée par le ministère délégué chargé de la Promotion des investissements, de l’Industrie et de la Souveraineté économique, l’édition 2026 a voulu rapprocher l’industrie de celles et ceux qui la connaissent le moins : faire entrer les jeunes dans les usines, présenter les métiers et les formations qui y mènent, et montrer les femmes et les entreprises qui font l’industrie togolaise.',
    },
    { type: 'day', label: 'Lundi 16 novembre', title: 'L’ouverture' },
    {
      type: 'p',
      text: 'La semaine s’est ouverte dans la grande salle du Palais des Congrès de Lomé. Après les allocutions officielles, dont celle du ministre délégué Dr Arthur Lilas TRIMUA, les labels « Usine ouverte » et « École partenaire » ont été remis aux entreprises et aux établissements engagés dans l’événement.',
    },
    { type: 'image', image: { name: 'labels', alt: 'Remise d’un label « École partenaire » sur la scène du Palais des Congrès', caption: 'Remise des labels « Usine ouverte » et « École partenaire »' } },
    {
      type: 'p',
      text: 'Un panel a ensuite débattu du thème national. La matinée s’est achevée par l’ouverture de l’exposition « Fabriqué au Togo » et la visite des stands des industriels par le ministre.',
    },
    { type: 'image', image: { name: 'stands', alt: 'Le ministre et les autorités devant un stand de l’exposition', caption: 'Visite des stands de l’exposition « Fabriqué au Togo »' } },
    { type: 'day', label: 'Mardi 17 novembre', title: 'Les jeunes et les métiers' },
    {
      type: 'p',
      text: 'Le matin, des écoles ont visité des usines. L’après-midi, le Forum d’orientation des métiers a réuni élèves, étudiants, établissements de formation et entreprises autour des métiers de l’industrie et des parcours qui y conduisent.',
    },
    { type: 'image', image: { name: 'ecoles-usines', alt: 'Des élèves écoutent les explications d’un responsable pendant une visite d’usine', caption: 'Visites d’usines par les écoles', position: 'top' } },
    {
      type: 'p',
      text: 'La journée s’est terminée par le panel « Ils ont commencé petit », où des industriels ont raconté leurs débuts et répondu aux questions d’une salle majoritairement jeune.',
    },
    { type: 'image', image: { name: 'temoignages', alt: 'Des élèves applaudissent dans la grande salle', caption: 'Panel : témoignages d’industriels' } },
    { type: 'day', label: 'Mercredi 18 novembre', title: 'Les femmes dans l’industrie' },
    {
      type: 'p',
      text: 'La troisième journée a mis en avant les femmes de l’industrie. Le panel « Les métiers de l’industrie au féminin » a été suivi d’un échange avec les Nana Benz, figures historiques du commerce togolais, devant des délégations de jeunes femmes.',
    },
    { type: 'image', image: { name: 'nana-benz', alt: 'Une intervenante prend la parole pendant l’échange avec les Nana Benz', caption: 'Échange avec les Nana Benz' } },
    { type: 'day', label: 'Jeudi 19 et vendredi 20 novembre', title: 'Les usines ouvertes au public' },
    {
      type: 'p',
      text: 'Les deux derniers jours ont été consacrés aux visites d’usines des particuliers. Les participants inscrits sont partis du Palais des Congrès de Lomé et du Lycée d’Agoé pour découvrir, casque sur la tête, des sites industriels labellisés « Usine ouverte ».',
    },
    { type: 'image', image: { name: 'visites', alt: 'Des visiteurs en casque et gilet de sécurité pendant une visite d’usine', caption: 'Visite d’un site industriel' } },
    {
      type: 'p',
      text: 'Avant les visites, les participants interrogés jugeaient à 4,8 sur 5 que transformer localement renforce le pays, mais ne notaient qu’à 2,6 sur 5 leur connaissance des usines et des métiers locaux. C’est précisément cet écart que la Semaine de l’industrie veut continuer à réduire.',
    },
  ] as ArticleBlock[],
}

export const GALLERY_INTRO =
  'Quelques images de la semaine, de l’ouverture au Palais des Congrès aux visites d’usines. Toutes les photos sont disponibles sur la galerie officielle.'

export const GALLERY: BilanImage[] = [
  { name: 'g01', alt: 'Des élèves en uniforme arrivent au Palais des Congrès', caption: 'Arrivée des participants' },
  { name: 'g02', alt: 'Les officiels installés au premier rang de la grande salle', caption: 'Installation des officiels' },
  { name: 'g03', alt: 'Remise d’un label « Usine ouverte »', caption: 'Remise des labels' },
  { name: 'ouverture', alt: 'Allocution à la tribune du Palais des Congrès', caption: 'Allocution d’ouverture' },
  { name: 'g04', alt: 'Le ministre échange avec un exposant', caption: 'Visite des stands par le ministre' },
  { name: 'g05', alt: 'Des élèves pendant une visite d’usine', caption: 'Visites d’usines par les écoles' },
  { name: 'g06', alt: 'Vue générale de la grande salle pendant le Forum d’orientation des métiers', caption: 'Forum d’orientation des métiers' },
  { name: 'g07', alt: 'Des industriels sur la scène du panel', caption: 'Panel : témoignages d’industriels' },
  { name: 'femmes', alt: 'Photo de groupe des intervenantes et des autorités', caption: 'Les métiers de l’industrie au féminin' },
  { name: 'g09', alt: 'Une participante prend la parole dans la salle', caption: 'Échange avec la salle' },
  { name: 'g10', alt: 'Un guide montre une installation à des visiteurs en casque', caption: 'Visites d’usines' },
  { name: 'g11', alt: 'Photo de groupe des visiteurs devant un site industriel', caption: 'Visites d’usines' },
]

export const ORGANIZER = {
  title: 'Organisé par',
  logo: { src: '/brand/bloc-ministere-mdpise.png', alt: 'République togolaise · Ministère délégué chargé de la Promotion des investissements, de l’Industrie et de la Souveraineté économique' },
}
