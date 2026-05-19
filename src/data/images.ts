// Curated pool of Unsplash photo IDs grouped by theme.
// We pick from these by seeded index to get consistent images per item.

type Theme =
  | 'pottery'
  | 'perfume'
  | 'leather'
  | 'art'
  | 'boardgame'
  | 'cooking'
  | 'pilates'
  | 'escape'
  | 'climbing'
  | 'golf'
  | 'archery'
  | 'vr'
  | 'picnic'
  | 'wine'
  | 'rooftop'
  | 'korean'
  | 'cafe'
  | 'bar'
  | 'team'
  | 'office';

const POOL: Record<Theme, string[]> = {
  pottery: [
    '1565193566173-7a0ee3dbe261',
    '1606722590583-6951b5ea92ad',
    '1525974160448-038dacadcc71',
    '1610701596007-11502861dcfa',
  ],
  perfume: [
    '1541643600914-78b084683601',
    '1592945403244-b3fbafd7f539',
    '1615634260167-c8cdede054de',
    '1523293182086-7651a899d37f',
  ],
  leather: [
    '1531995811006-35cb42e1a022',
    '1473093226795-af9932fe5856',
    '1604176354204-9268737828e4',
    '1452860606245-08befc0ff44b',
  ],
  art: [
    '1531058020387-3be344556be6',
    '1545987796-200677ee1011',
    '1547826039-bfc35e0f1ea8',
    '1577720580479-7d839d829c73',
  ],
  boardgame: [
    '1606503153255-59d8b8b82176',
    '1611996575749-79a3a250f948',
    '1632501641765-e568d28b0015',
    '1610890716171-6b1bb98ffd09',
  ],
  cooking: [
    '1556909114-f6e7ad7d3136',
    '1547573854-74d2a71d0826',
    '1551218808-94e220e084d2',
    '1565895405138-6c3a1555da6a',
  ],
  pilates: [
    '1518611012118-696072aa579a',
    '1518310952931-b1de897abd40',
    '1545205597-3d9d02c29597',
    '1571019613454-1cb2f99b2d8b',
  ],
  escape: [
    '1581905764498-f1b60bae941a',
    '1606503153255-59d8b8b82176',
    '1538481199705-c710c4e965fc',
    '1542273917363-3b1817f69a2d',
  ],
  climbing: [
    '1522163182402-834f871fd851',
    '1571902943202-507ec2618e8f',
    '1583292650898-7d22cd27ca6f',
    '1522163182402-834f871fd851',
  ],
  golf: [
    '1592919505780-303950717480',
    '1535131749006-b7f58c99034b',
    '1587174486073-ae5e5cff23aa',
    '1535132011086-b8818f016104',
  ],
  archery: [
    '1565992441121-4367c2967103',
    '1535131749006-b7f58c99034b',
    '1592919505780-303950717480',
    '1535132011086-b8818f016104',
  ],
  vr: [
    '1593508512255-86ab42a8e620',
    '1622979135225-d2ba269cf1ac',
    '1605379399642-870262d3d051',
    '1593508512255-86ab42a8e620',
  ],
  picnic: [
    '1526401485004-46910ecc8e51',
    '1532635241-17e820acc59f',
    '1530541930197-ff16ac917b0e',
    '1517457373958-b7bdd4587205',
  ],
  wine: [
    '1510812431401-41d2bd2722f3',
    '1547595628-c61a29f496f0',
    '1568213816046-0ee1c42bd559',
    '1506377247377-2a5b3b417ebb',
    '1547595628-c61a29f496f0',
  ],
  rooftop: [
    '1517248135467-4c7edcad34c4',
    '1546195643-70f48f9c5b87',
    '1530541930197-ff16ac917b0e',
    '1517248135467-4c7edcad34c4',
  ],
  korean: [
    '1571115177098-24ec42ed204d',
    '1604908176997-125f25cc6f3d',
    '1607330289024-1535c6b4e1c1',
    '1414235077428-338989a2e8c0',
    '1546069901-ba9599a7e63c',
  ],
  cafe: [
    '1554118811-1e0d58224f24',
    '1453614512568-c4024d13c247',
    '1559925393-8be0ec4767c8',
    '1445116572660-236099ec97a0',
  ],
  bar: [
    '1572116469696-31de0f17cc34',
    '1538488881038-e252a119ace7',
    '1470337458703-46ad1756a187',
    '1572116469696-31de0f17cc34',
  ],
  team: [
    '1521737604893-d14cc237f11d',
    '1543269865-cbf427effbad',
    '1522071820081-009f0129c71c',
    '1531058020387-3be344556be6',
  ],
  office: [
    '1497366216548-37526070297c',
    '1497366754035-f200968a6e72',
    '1568992687947-868a62a9f521',
    '1497032628192-86f99bcd76bc',
  ],
};

export function img(theme: Theme, seed: number, w = 800, h = 600): string {
  const pool = POOL[theme];
  const id = pool[seed % pool.length];
  return `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;
}

export function imgRandom(theme: Theme, seed: string, w = 800, h = 600): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  return img(theme, Math.abs(hash), w, h);
}
