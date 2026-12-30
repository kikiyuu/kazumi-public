export type WorkCategory = 'clothes' | 'art'

export type Work = {
  id: string
  title: string
  category: WorkCategory
  categoryLabel: string
  imageSrc: string
  imageAlt: string
}

/** HOMEサンプル用のダミー作品。実画像差し替え前提。 */
export const works: Work[] = [
  {
    id: 'clothes-01',
    title: '羽織り（仮）',
    category: 'clothes',
    categoryLabel: '洋服',
    imageSrc: '/images/work-clothes-01.svg',
    imageAlt: '洋服のダミー画像',
  },
  {
    id: 'art-01',
    title: '油絵（仮）',
    category: 'art',
    categoryLabel: '絵画',
    imageSrc: '/images/work-art-01.svg',
    imageAlt: '絵画のダミー画像',
  },
  {
    id: 'clothes-02',
    title: 'ワンピース（仮）',
    category: 'clothes',
    categoryLabel: '洋服',
    imageSrc: '/images/work-clothes-02.svg',
    imageAlt: '洋服のダミー画像',
  },
  {
    id: 'art-02',
    title: '抽象画（仮）',
    category: 'art',
    categoryLabel: '絵画',
    imageSrc: '/images/work-art-02.svg',
    imageAlt: '絵画のダミー画像',
  },
  {
    id: 'clothes-03',
    title: 'トップス（仮）',
    category: 'clothes',
    categoryLabel: '洋服',
    imageSrc: '/images/work-clothes-03.svg',
    imageAlt: '洋服のダミー画像',
  },
  {
    id: 'art-03',
    title: '静物（仮）',
    category: 'art',
    categoryLabel: '絵画',
    imageSrc: '/images/work-art-03.svg',
    imageAlt: '絵画のダミー画像',
  },
]
