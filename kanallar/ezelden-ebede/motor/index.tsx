import { Composition, registerRoot, staticFile } from 'remotion';
import { Kalem } from './Kalem';
const Root = () => <Composition id="Tevhid60" component={Kalem as any} width={1920} height={1080} fps={30} durationInFrames={30}
  defaultProps={{ lines: [], words: [] } as any}
  calculateMetadata={async ({ props }: any) => { const L = await (await fetch(staticFile('data/lines.json'))).json(); const words = await (await fetch(staticFile('data/words.json'))).json();
    return { durationInFrames: Math.ceil(L.duration * 30), props: { ...props, lines: L.lines, words } }; }} />;
registerRoot(Root);
