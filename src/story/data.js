// What the player can find (CLUES), the seven questions (CASE), and the lines the men said about things.
// A clue: [title, line, heading in the notebook, paper that opens again]
const F = 'The first evening', T3 = 'Three in the morning', B = 'His body', C = 'The crypt', SR = 'The sick room', H = 'The house', P = 'Papers', W = 'What men said', N2 = 'The second night';
export const HEADS = [F, T3, B, C, SR, H, P, W, N2];
export const CLUES = {
  dust: ['Dust and wax', 'Elias had been on his knees in the crypt.', F],
  s_abbot: ['The Abbot at supper', 'He does not eat. He watches Elias.', F], s_tobias: ['Tobias at supper', 'He fills Matthias\'s cup before his own.', F], s_matthias: ['Matthias at supper', 'Huge hands. They shake when he pours.', F], s_silas: ['Silas at supper', 'He eats nothing. Not one word in forty years. His eyes stay on me.', F], s_luke: ['Luke at supper', 'He warms his hands on his cup. He smiles at me.', F],
  snow: ['Tracks in the snow', 'One line. Library to shed and back. Nobody else crossed since the snow stopped.', T3], bolted: ['The bolted door', 'Bolted from inside at three. Matthias drew the bolt to let me in.', T3], bench: ['The bench', 'Pulled out of its row to stand under the bell rope.', T3],
  neck: ['The rope mark', 'No bruise under it. A rope bruises a living neck.', B], head: ['Broken skull', 'One hit from behind. Something round and heavy.', B], face: ['Blood on his face', 'It ran sideways. He lay on his side for a while.', B], hands: ['His hands', 'No cut, no bruise. He did not fight. One hand is half closed, empty.', B], feet: ['Dry sandals', 'No snow, no wet. He did not walk here through the snow.', B], key: ['The small key', 'Under his tongue, as in Turin. He left it for me.', B],
  casewall: ['Elias\'s wall', 'He never stopped. He came here to find Clara Weiss.', P, 'casewall'],
  smallskull: ['The small skull', 'A child\'s, by the teeth. Every skull here has a name. Not this one.', C], medal: ['Silver medal', 'Saint Christopher, for safe roads. On the back, a child\'s writing: C. W.', C], pestle: ['The marble pestle', 'Not a bone. A marble pestle, for crushing medicine. Blood on the heavy end.', C], stain: ['Washed floor', 'Still wet. Pink in the cracks. Someone washed blood away here.', C], stump: ['Elias\'s candle', 'Fallen by the small skull. It went out at the fifth ring.', C], stair: ['The crypt stair', 'Thirty steps. Dust on every one. No heel marks.', C], drag: ['The iron door', 'No handle on this side. Fresh scratches. Warm air, and a smell of medicine.', C],
  passage: ['The hidden stair', 'Steps behind the medicine. Sick room to crypt to church. No snow to cross.', SR], mortar: ['Marble mortar', 'Heavy white marble. The pestle is gone from its bowl.', SR], bottle: ['Poppy bottle', 'Poppy, for sleep. Half empty. Seven drops make one night\'s sleep.', SR, 'label'], lukecup: ['Luke\'s cup', 'On his table. Full. Cold. As bitter as mine.', SR], queen: ['The black queen', 'I played Elias\'s last move for him. He won.', SR],
  knife: ['Knife marks', 'A child\'s height, cut once a year. The top mark is above my head.', H], guestbook: ['Guest book, 1946', '13 November 1946, the night she was lost. J. Hahn came by car.', P, 'guestbook'], suitcase: ['A packed suitcase', 'Everyday clothes, not robes. Two sizes. One is very large.', H], tickets: ['Two train tickets', 'Two tickets to Genoa, one way, for this Sunday.', P, 'tickets'], burnt: ['Burned letter', 'Half burned in the Abbot\'s fire. “I came for one of your sons.”', P, 'burnt'], register: ['The register', 'Six men and their years. After 1931, nothing about any man\'s past.', P, 'register'],
  light: ['Two shadows', 'At two Tobias saw the church windows lit from below. Two shadows, then one.', W], hiscandle: ['His candle', 'Tobias says Matthias\'s candle stood on the bench all night. It never moved.', W], cups: ['The night cups', 'Matthias fills them at nine, from the pot on the doctor\'s stove.', W],
  mycup: ['My own cup', 'Bitter at the bottom. I slept while he died.', H], cup: ['Matthias\'s cup', 'By the gap where a bench was pulled out. Empty. As bitter as mine.', H],
  letter: ['Elias\'s letter', 'He could not wake me. He took the doctor\'s pestle down himself.', N2, 'coat'], hand: ['One handwriting', 'J. Hahn in the guest book. The label on the poppy. The same handwriting.', N2], below: ['He came from below', 'The iron door, then the crypt stair. The church door is still bolted.', N2]
};
export const CUPS = ['mycup', 'cup', 'lukecup'];
/** no(S, clue): special words for an answer that is close but not enough */
export const CASE = [
  { id: 'hang', q: 'Did he hang himself?', ok: ['neck', 'head', 'face'], a: 'No. He was dead before the rope.' },
  { id: 'when', q: 'When did he die?', ok: ['stump', 'light'], a: 'Two o\'clock.' },
  { id: 'where', q: 'Where did he die?', ok: ['stain', 'stump', 'light'], a: 'In the crypt, not the church.' },
  { id: 'what', q: 'What killed him?', ok: ['pestle'], a: 'One hit with a marble pestle.' },
  { id: 'sleep', q: 'Why did nobody wake?', ok: ['bottle', ...CUPS], a: 'Poppy in the night tea.', no: (S, c) => CUPS.includes(c) && !S.clues.bottle ? 'Bitter tea. But what was in it? I do not know yet.' : c === 'bottle' && !CUPS.some(k => S.clues[k]) ? 'Poppy, yes. But in whose cup? I have not looked.' : '' },
  { id: 'way', q: 'Is there another way into the church?', ok: ['passage'], a: 'Yes. A hidden stair, from the sick room.' },
  { id: 'clara', q: 'Where is Clara Weiss?', ok: ['medal'], a: 'In the crypt. She never left this mountain.', no: (S, c) => c === 'smallskull' ? 'A child\'s skull with no name. I need her name on something.' : '' }];
export const done = S => CASE.filter(q => S.solved[q.id]).length;
export const need = S => done(S) === CASE.length;
/** the last question stays shut until the other six are answered */
export const shut = (S, q) => q.id === 'clara' && done(S) < CASE.length - 1;
export const NAMES = ['abbot', 'tobias', 'silas', 'matthias', 'luke'];
export const FULL = { abbot: 'Abbot Benedikt', tobias: 'Brother Tobias', silas: 'Brother Silas', matthias: 'Brother Matthias', luke: 'Brother Luke' };
export const SHORT = { abbot: 'the Abbot', tobias: 'Tobias', silas: 'Silas', matthias: 'Matthias', luke: 'Luke' };
