import './styles/kor.css'
import KORNav from './components/KORNav'
import KORHero from './components/KORHero'
import KORStatement from './components/KORStatement'

export default function App() {
  return (
    <div className="kor-page">

      <KORNav />
      <KORHero />

      <div className="kor-below-hero">
        <KORStatement />

        <div className="kor-stats">
          <div className="kor-stat">
            <div className="kor-stat-value">$<em>4.2</em>B+</div>
            <div className="kor-stat-label">Addressable creator economy</div>
          </div>
          <div className="kor-stat">
            <div className="kor-stat-value"><em>100</em>%</div>
            <div className="kor-stat-label">On-chain rights provenance</div>
          </div>
          <div className="kor-stat">
            <div className="kor-stat-value"><em>0</em></div>
            <div className="kor-stat-label">Middlemen. Direct creator monetization</div>
          </div>
          <div className="kor-stat">
            <div className="kor-stat-value">Real<em>-time</em></div>
            <div className="kor-stat-label">Revenue share & attribution</div>
          </div>
        </div>
      </div>

    </div>
  )
}
