import NumberList from './NumberList.jsx'
import BuildParts from './BuildParts.jsx'
import Converter from './Converter.jsx'

const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i)
const Es = ({ children, wrong = false }) => <span className={'es' + (wrong ? ' x' : '')}>{children}</span>

export default function ExplainScreen({ play }) {
  return (
    <div className="explain">
      <h1 id="explain-title">スペイン語の数字のしくみ</h1>
      <p className="lead">
        数字やつづりを押すと読み上げます。このアプリでは、1と1で終わる数はunoの形（veintiuno、treinta y uno）で扱います。
      </p>
      <div className="toc">
        <a href="#explain-1">0〜15</a>
        <a href="#explain-2">16〜29</a>
        <a href="#explain-3">30〜99</a>
        <a href="#explain-4">100〜999</a>
        <a href="#explain-5">1000〜10000</a>
        <a href="#explain-6">組み立て方</a>
      </div>

      <h2 id="sec-1">0〜15</h2>
      <p>0〜15はそれぞれ形が決まっていて、規則はありません。そのまま覚えます。</p>
      <NumberList nums={range(0, 15)} play={play} />

      <h2 id="sec-2">16〜29</h2>
      <p>16〜19は「dieci＋一の位」、21〜29は「veinti＋一の位」で、どちらも1語で書きます。20はveinteです。</p>
      <div className="rule">
        アクセント記号がつくのは<Es>dieciséis</Es>、<Es>veintidós</Es>、<Es>veintitrés</Es>、<Es>veintiséis</Es>の4つです。
      </div>
      <NumberList nums={range(16, 29)} play={play} />

      <h2 id="sec-3">30〜99</h2>
      <p>
        30以上は「十の位 y 一の位」の形で書きます（<Es>treinta y uno</Es>）。yを入れるのは十の位と一の位の間だけです。
      </p>
      <h3>十の位</h3>
      <NumberList nums={[30, 40, 50, 60, 70, 80, 90]} play={play} />
      <div className="rule">
        60の<Es>sesenta</Es>と70の<Es>setenta</Es>、16の<Es>dieciséis</Es>と60の<Es>sesenta</Es>は聞き間違えやすい組み合わせです。
      </div>
      <h3>例</h3>
      <NumberList nums={[31, 45, 67, 76, 99]} play={play} />

      <h2 id="sec-4">100〜999</h2>
      <p>
        100ちょうどは<Es>cien</Es>です。101〜199は<Es>ciento</Es>のあとに残りを続けます。
      </p>
      <NumberList nums={[100, 101, 120, 199]} play={play} />
      <h3>百の位（黄色の枠は不規則な形）</h3>
      <NumberList nums={[200, 300, 400, 500, 600, 700, 800, 900]} irregular={[500, 700, 900]} play={play} />
      <div className="rule">
        500、700、900は<Es wrong>cincocientos</Es>、<Es wrong>sietecientos</Es>、<Es wrong>nuevecientos</Es>ではなく、
        <Es>quinientos</Es>、<Es>setecientos</Es>、<Es>novecientos</Es>です。
      </div>
      <div className="rule">
        百の位のあとにはyを入れません。<Es>ciento veinte</Es>（<Es wrong>ciento y veinte</Es>）、<Es>trescientos cuarenta y siete</Es>
        のように書きます。
      </div>

      <h2 id="sec-5">1000〜10000</h2>
      <p>
        1000は<Es>mil</Es>です。<Es wrong>un mil</Es>とは言いません。2000以上は「数 mil」で、milは複数形になりません（<Es>dos mil</Es>、
        <Es wrong>dos miles</Es>）。
      </p>
      <NumberList nums={[1000, 2000, 3000, 5000, 7000, 9000, 10000]} irregular={[1000]} play={play} />
      <h3>例</h3>
      <NumberList nums={[1100, 1999, 2026, 4500, 10000]} play={play} />

      <h2 id="sec-6">組み立て方</h2>
      <p>大きい位から順に「千の位」「百の位」「残りの2けた」に区切って、それぞれを並べます。</p>
      <BuildParts n={7384} showTotal />
      <h3>好きな数字で試す（0〜10000）</h3>
      <Converter play={play} />
    </div>
  )
}
